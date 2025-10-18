This is the Nano Banana AI Image Editor (Next.js App Router).

## Getting Started

Environment variables:

Create a `.env.local` with at least:

```
NEXT_PUBLIC_SITE_URL=http://localhost:3005
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

Supabase settings:
- Add Google as an OAuth provider in Supabase Auth.
- Authorized redirect URLs must include:
  - http://localhost:3005/auth/callback
  - https://och.ai/auth/callback

## 开发环境

### 使用Docker（推荐）

```bash
# 1. 创建开发环境配置
cp env.example .env.local
# 编辑 .env.local 文件

# 2. 创建开发环境Docker配置
# 参考 DEVELOPMENT.md 文件

# 3. 启动开发环境
docker compose -f docker-compose.dev.yml up -d

# 4. 访问应用
open http://localhost:3006
```

### 本地开发

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3005](http://localhost:3005) with your browser to see the result.

详细开发环境设置请参考 [DEVELOPMENT.md](./DEVELOPMENT.md)

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
