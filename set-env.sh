#!/bin/bash
# 设置环境变量脚本

# 从 .env.local 文件读取环境变量
if [ -f .env.local ]; then
    echo "Loading environment variables from .env.local..."
    export $(grep -v '^#' .env.local | xargs)
    echo "Environment variables loaded successfully"
else
    echo "Error: .env.local file not found"
    exit 1
fi

# 验证关键环境变量
echo "Checking environment variables:"
echo "NEXT_PUBLIC_SUPABASE_URL: ${NEXT_PUBLIC_SUPABASE_URL:-NOT SET}"
echo "NEXT_PUBLIC_SUPABASE_ANON_KEY: ${NEXT_PUBLIC_SUPABASE_ANON_KEY:+SET}"
echo "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: ${NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY:+SET}"
echo "POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:+SET}"
