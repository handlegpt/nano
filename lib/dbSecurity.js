// 数据库安全配置
import { PrismaClient } from '@prisma/client';

// 数据库连接池配置
const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL,
    },
  },
  // 生产环境配置
  ...(process.env.NODE_ENV === 'production' && {
    log: ['error', 'warn'],
    errorFormat: 'minimal',
  }),
});

// 数据库查询安全包装器
export async function secureQuery(queryFn, userId) {
  try {
    // 添加用户上下文验证
    if (userId && typeof userId !== 'string') {
      throw new Error('Invalid user ID');
    }
    
    // 执行查询
    const result = await queryFn();
    
    // 记录查询日志（生产环境）
    if (process.env.NODE_ENV === 'production') {
      console.log(`Query executed for user: ${userId}`);
    }
    
    return result;
  } catch (error) {
    // 记录错误但不泄露敏感信息
    console.error('Database query error:', error.message);
    throw new Error('Database operation failed');
  }
}

// 用户数据访问控制
export async function getUserData(userId, requestedUserId) {
  if (userId !== requestedUserId) {
    throw new Error('Unauthorized access');
  }
  
  return secureQuery(
    () => prisma.user.findUnique({ 
      where: { id: userId },
      select: {
        id: true,
        email: true,
        credits: true,
        plan: true,
        createdAt: true,
        // 不返回敏感字段
      }
    }),
    userId
  );
}

// 安全的积分操作
export async function updateUserCredits(userId, delta, reason, ref = null) {
  return secureQuery(
    () => prisma.$transaction(async (tx) => {
      // 检查用户是否存在
      const user = await tx.user.findUnique({ where: { id: userId } });
      if (!user) {
        throw new Error('User not found');
      }
      
      // 检查积分是否足够（如果是扣除操作）
      if (delta < 0 && user.credits + delta < 0) {
        throw new Error('Insufficient credits');
      }
      
      // 更新用户积分
      const updatedUser = await tx.user.update({
        where: { id: userId },
        data: { credits: { increment: delta } }
      });
      
      // 记录积分变动
      await tx.creditLedger.create({
        data: {
          userId,
          delta,
          reason,
          ref
        }
      });
      
      return updatedUser;
    }),
    userId
  );
}

export { prisma };
