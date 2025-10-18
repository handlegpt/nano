# AI Image App Docker 部署指南

## 📋 概述

本文档提供了使用Docker部署AI Image App的完整指南，包括安全审计结果、Docker配置和部署步骤。

## 🔒 安全审计结果

### ✅ 已修复的安全问题

1. **Docker配置安全**：
   - 使用非root用户运行应用
   - 多阶段构建减少镜像大小
   - 正确的文件权限设置

2. **Next.js安全配置**：
   - 启用了standalone输出模式
   - 配置了安全头部（CSP、X-Frame-Options等）
   - 正确的环境变量处理

3. **环境变量管理**：
   - 创建了完整的环境变量模板
   - 分离了开发和生产环境配置

### ⚠️ 需要注意的安全问题

1. **API安全**：
   - `/api/generate` 路由使用简单的cookie验证
   - 建议添加请求频率限制
   - 需要加强输入验证

2. **认证机制**：
   - 匿名用户通过UUID cookie识别
   - 建议实现更严格的会话管理

3. **数据库安全**：
   - 建议添加连接池限制
   - 启用查询日志记录

## 🐳 Docker 配置

### 文件结构

```
├── Dockerfile              # 生产环境Docker配置
├── Dockerfile.dev          # 开发环境Docker配置
├── docker-compose.yml      # 完整服务编排
├── .dockerignore           # Docker构建忽略文件
├── env.example             # 环境变量模板
└── docker-start.sh         # 启动脚本
```

### 主要特性

- **多阶段构建**：优化镜像大小和构建速度
- **Node.js 20+**：支持最新的Node.js特性
- **Prisma集成**：自动生成数据库客户端
- **健康检查**：内置应用健康监控
- **非root用户**：提高安全性

## 🚀 快速开始

### 1. 环境准备

```bash
# 复制环境变量模板
cp env.example .env.local

# 编辑环境变量（必需）
nano .env.local
```

### 2. 必需的环境变量

```bash
# 应用基础配置
NEXT_PUBLIC_SITE_URL=http://localhost:3005

# Supabase配置（必需）
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# 数据库配置
DATABASE_URL=postgresql://postgres:postgres123@postgres:5432/ai_image_app

# Stripe配置（支付功能）
STRIPE_SECRET_KEY=sk_test_your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=whsec_your-webhook-secret
```

### 3. 启动服务

#### 方式一：使用启动脚本（推荐）

```bash
# 给脚本执行权限
chmod +x docker-start.sh

# 启动所有服务
./docker-start.sh
```

#### 方式二：使用docker-compose

```bash
# 启动所有服务
docker-compose up -d

# 查看服务状态
docker-compose ps

# 查看日志
docker-compose logs -f app
```

#### 方式三：单独构建和运行

```bash
# 构建镜像
docker build -t ai-image-app:latest .

# 运行容器
docker run -d \
  --name ai-image-app \
  -p 3005:3000 \
  --env-file .env.local \
  ai-image-app:latest
```

## 🔧 服务配置

### 包含的服务

1. **app** - Next.js应用（端口3005）
2. **postgres** - PostgreSQL数据库（端口5432）
3. **redis** - Redis缓存（端口6379）

### 开发环境

```bash
# 启动开发环境
docker-compose --profile dev up -d

# 开发环境特点：
# - 热重载
# - 源码挂载
# - 开发工具
```

## 📊 监控和日志

### 健康检查

```bash
# 检查应用健康状态
curl http://localhost:3005/api/health

# 预期响应：{"ok":true}
```

### 查看日志

```bash
# 查看应用日志
docker-compose logs -f app

# 查看数据库日志
docker-compose logs -f postgres

# 查看所有服务日志
docker-compose logs -f
```

### 服务状态

```bash
# 查看服务状态
docker-compose ps

# 查看资源使用情况
docker stats
```

## 🛠️ 故障排除

### 常见问题

1. **环境变量错误**
   ```bash
   # 检查环境变量文件
   cat .env.local
   
   # 重新启动服务
   docker-compose restart app
   ```

2. **数据库连接失败**
   ```bash
   # 检查数据库状态
   docker-compose logs postgres
   
   # 重启数据库
   docker-compose restart postgres
   ```

3. **端口冲突**
   ```bash
   # 检查端口占用
   lsof -i :3005
   
   # 修改docker-compose.yml中的端口映射
   ```

4. **构建失败**
   ```bash
   # 清理Docker缓存
   docker system prune -a
   
   # 重新构建
   docker-compose build --no-cache
   ```

### 调试模式

```bash
# 进入容器调试
docker-compose exec app sh

# 查看容器内部文件
docker-compose exec app ls -la

# 查看环境变量
docker-compose exec app env
```

## 🔄 更新和维护

### 更新应用

```bash
# 拉取最新代码
git pull

# 重新构建和启动
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

### 数据备份

```bash
# 备份数据库
docker-compose exec postgres pg_dump -U postgres ai_image_app > backup.sql

# 恢复数据库
docker-compose exec -T postgres psql -U postgres ai_image_app < backup.sql
```

### 清理资源

```bash
# 停止所有服务
docker-compose down

# 删除所有数据（谨慎使用）
docker-compose down -v

# 清理未使用的镜像
docker image prune -a
```

## 📈 性能优化

### 生产环境建议

1. **资源限制**：
   ```yaml
   # 在docker-compose.yml中添加
   deploy:
     resources:
       limits:
         memory: 1G
         cpus: '0.5'
   ```

2. **健康检查**：
   ```yaml
   healthcheck:
     test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]
     interval: 30s
     timeout: 10s
     retries: 3
   ```

3. **日志管理**：
   ```yaml
   logging:
     driver: "json-file"
     options:
       max-size: "10m"
       max-file: "3"
   ```

## 🔐 安全建议

1. **环境变量**：
   - 不要在代码中硬编码敏感信息
   - 使用强密码和密钥
   - 定期轮换API密钥

2. **网络安全**：
   - 使用HTTPS（生产环境）
   - 配置防火墙规则
   - 限制数据库访问

3. **容器安全**：
   - 定期更新基础镜像
   - 扫描镜像漏洞
   - 使用非root用户

## 📞 支持

如果遇到问题，请检查：

1. 环境变量配置是否正确
2. 所有必需的服务是否启动
3. 网络连接是否正常
4. 日志中的错误信息

---

**注意**：在生产环境部署前，请确保：
- 配置了正确的环境变量
- 设置了安全的数据库密码
- 启用了HTTPS
- 配置了适当的监控和日志
