# 开发环境设置指南

## 🚀 快速开始

### 1. 环境准备

```bash
# 复制环境变量模板
cp env.example .env.local

# 编辑环境变量（开发环境）
nano .env.local
```

### 2. 开发环境配置

创建 `docker-compose.dev.yml` 文件（此文件不会被提交到Git）：

```yaml
# 开发环境配置示例
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    container_name: ochai-dev-db
    ports:
      - "5433:5432"
    environment:
      POSTGRES_DB: ochai_dev
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres123
    volumes:
      - postgres_dev_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    container_name: ochai-dev-redis
    ports:
      - "6380:6379"
    volumes:
      - redis_dev_data:/data

  app:
    build:
      context: .
      dockerfile: Dockerfile.dev
    container_name: ochai-dev-app
    ports:
      - "3006:3000"
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgresql://postgres:postgres123@postgres:5432/ochai_dev
      - REDIS_URL=redis://redis:6379
      - NEXT_PUBLIC_SITE_URL=http://localhost:3006
      - NEXT_PUBLIC_SUPABASE_URL=${NEXT_PUBLIC_SUPABASE_URL}
      - NEXT_PUBLIC_SUPABASE_ANON_KEY=${NEXT_PUBLIC_SUPABASE_ANON_KEY}
    volumes:
      - .:/app
      - /app/node_modules
      - /app/.next
      - /app/.env.local
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy

volumes:
  postgres_dev_data:
  redis_dev_data:
```

### 3. 启动开发环境

```bash
# 启动开发环境
docker compose -f docker-compose.dev.yml up -d

# 查看日志
docker compose -f docker-compose.dev.yml logs -f app

# 停止开发环境
docker compose -f docker-compose.dev.yml down
```

### 4. 访问应用

- **应用地址**: http://localhost:3006
- **数据库**: localhost:5433
- **Redis**: localhost:6380

## 🔧 开发环境特性

### 端口配置
- **应用**: 3006 (避免与生产环境3005冲突)
- **数据库**: 5433 (避免与生产环境5432冲突)
- **Redis**: 6380 (避免与生产环境6379冲突)

### 热重载
开发环境支持代码热重载，修改代码后自动重启。

### 数据库管理
```bash
# 连接开发数据库
docker exec -it ochai-dev-db psql -U postgres -d ochai_dev

# 重置开发数据库
docker compose -f docker-compose.dev.yml down -v
docker compose -f docker-compose.dev.yml up -d
```

## 📝 注意事项

1. **环境变量**: 开发环境使用 `.env.local` 文件
2. **数据持久化**: 开发环境数据存储在独立的Docker volumes中
3. **端口冲突**: 开发环境使用不同端口避免与生产环境冲突
4. **文件同步**: 开发环境支持文件同步，修改代码立即生效

## 🚨 故障排除

### 端口被占用
```bash
# 检查端口占用
lsof -i :3006
lsof -i :5433
lsof -i :6380

# 停止占用端口的进程
sudo kill -9 <PID>
```

### 数据库连接失败
```bash
# 检查数据库状态
docker compose -f docker-compose.dev.yml ps postgres

# 重启数据库
docker compose -f docker-compose.dev.yml restart postgres
```

### 环境变量问题
```bash
# 检查环境变量
docker compose -f docker-compose.dev.yml exec app env | grep NEXT_PUBLIC
```
