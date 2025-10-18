#!/bin/bash

# AI Image App Docker 启动脚本

set -e

echo "🚀 启动 AI Image App Docker 环境..."

# 检查Docker是否安装
if ! command -v docker &> /dev/null; then
    echo "❌ Docker 未安装，请先安装 Docker"
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose 未安装，请先安装 Docker Compose"
    exit 1
fi

# 检查环境变量文件
if [ ! -f .env.local ]; then
    echo "⚠️  未找到 .env.local 文件"
    echo "📝 请复制 env.example 为 .env.local 并配置必要的环境变量："
    echo "   cp env.example .env.local"
    echo "   然后编辑 .env.local 文件"
    exit 1
fi

# 创建必要的目录
mkdir -p logs

# 停止现有容器（如果存在）
echo "🛑 停止现有容器..."
docker-compose down

# 构建并启动服务
echo "🔨 构建 Docker 镜像..."
docker-compose build

echo "🚀 启动服务..."
docker-compose up -d

# 等待服务启动
echo "⏳ 等待服务启动..."
sleep 10

# 检查服务状态
echo "📊 检查服务状态..."
docker-compose ps

# 检查应用健康状态
echo "🏥 检查应用健康状态..."
for i in {1..30}; do
    if curl -f http://localhost:3005/api/health > /dev/null 2>&1; then
        echo "✅ 应用启动成功！"
        echo "🌐 访问地址: http://localhost:3005"
        echo "📊 查看日志: docker-compose logs -f app"
        echo "🛑 停止服务: docker-compose down"
        exit 0
    fi
    echo "⏳ 等待应用启动... ($i/30)"
    sleep 2
done

echo "❌ 应用启动失败，请检查日志："
docker-compose logs app
exit 1
