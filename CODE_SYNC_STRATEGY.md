# 🚀 代码同步与部署策略

## 📋 **仓库配置**

- **你的仓库**: https://github.com/handlegpt/nano
- **上游仓库**: https://github.com/themutherfvcker/ai-image-app
- **当前状态**: 已配置双远程仓库

## 🔄 **代码同步策略**

### **方案1：定期同步（推荐）**

#### **1. 创建同步脚本**
```bash
# 创建同步脚本
chmod +x sync-upstream.sh
```

#### **2. 定期同步流程**
```bash
# 1. 获取上游更新
git fetch upstream

# 2. 切换到主分支
git checkout main

# 3. 合并上游更改
git merge upstream/main

# 4. 解决冲突（如果有）
# 手动编辑冲突文件，然后：
git add .
git commit -m "Resolve merge conflicts"

# 5. 推送到你的仓库
git push origin main
```

### **方案2：分支策略**

#### **创建功能分支**
```bash
# 为你的修改创建分支
git checkout -b feature/my-customizations

# 提交你的修改
git add .
git commit -m "Add custom features and fixes"

# 推送到你的仓库
git push origin feature/my-customizations
```

#### **同步上游更新**
```bash
# 在主分支同步上游
git checkout main
git pull upstream main

# 合并你的功能分支
git merge feature/my-customizations
```

## 🚀 **生产环境部署**

### **1. 环境变量配置**
```bash
# 生产环境变量
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_SUPABASE_URL=your-production-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-production-anon-key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your-production-stripe-key
DATABASE_URL=your-production-database-url
STRIPE_SECRET_KEY=your-production-stripe-secret
STRIPE_WEBHOOK_SECRET=your-production-webhook-secret
```

### **2. Docker部署**
```bash
# 构建生产镜像
docker build -t nano-ai-app:latest .

# 运行生产容器
docker run -d \
  --name nano-ai-app \
  -p 3000:3000 \
  --env-file .env.production \
  nano-ai-app:latest
```

### **3. 数据库迁移**
```bash
# 运行数据库迁移
npx prisma migrate deploy
npx prisma generate
```

## 📝 **最佳实践**

### **1. 版本控制**
- 使用语义化版本号
- 为重要更新创建标签
- 保持详细的提交信息

### **2. 冲突解决**
- 定期同步上游更新
- 使用 `git diff` 检查冲突
- 测试合并后的代码

### **3. 备份策略**
- 定期备份数据库
- 保存环境变量配置
- 记录部署步骤

## 🔧 **自动化脚本**

### **同步脚本 (sync-upstream.sh)**
```bash
#!/bin/bash
echo "🔄 同步上游仓库..."
git fetch upstream
git checkout main
git merge upstream/main
git push origin main
echo "✅ 同步完成！"
```

### **部署脚本 (deploy.sh)**
```bash
#!/bin/bash
echo "🚀 开始部署..."
docker-compose down
docker-compose build --no-cache
docker-compose up -d
echo "✅ 部署完成！"
```

## 📊 **监控与维护**

### **1. 健康检查**
- 定期检查应用状态
- 监控数据库连接
- 检查API响应时间

### **2. 日志管理**
- 配置日志轮转
- 监控错误日志
- 设置告警机制

### **3. 性能优化**
- 定期更新依赖
- 优化数据库查询
- 监控内存使用

## 🎯 **总结**

通过这种策略，你可以：
1. ✅ 保持与上游仓库的同步
2. ✅ 保留你的自定义修改
3. ✅ 安全地部署到生产环境
4. ✅ 轻松管理版本和更新

记住：定期同步，及时解决冲突，保持代码库的整洁！
