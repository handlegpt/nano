#!/bin/bash
# 部署脚本

echo "🚀 Starting deployment..."

# 1. 加载环境变量
echo "📋 Loading environment variables..."
source ./set-env.sh

# 2. 停止现有容器
echo "🛑 Stopping existing containers..."
docker compose down

# 3. 清理Docker缓存
echo "🧹 Cleaning Docker cache..."
docker system prune -f

# 4. 重新构建
echo "🔨 Building application..."
docker compose build --no-cache

# 5. 启动服务
echo "🚀 Starting services..."
docker compose up -d

# 6. 等待服务启动
echo "⏳ Waiting for services to start..."
sleep 30

# 7. 检查服务状态
echo "🔍 Checking service status..."
docker compose ps

# 8. 验证环境变量
echo "✅ Verifying environment variables..."
curl -s http://localhost:3005/api/debug-env | jq . || curl -s http://localhost:3005/api/debug-env

# 9. 检查应用健康状态
echo "🏥 Checking application health..."
curl -s http://localhost:3005/api/health

echo "🎉 Deployment completed!"
