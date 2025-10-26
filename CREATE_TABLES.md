# 在Supabase中创建缺失的表

## 步骤1：登录Supabase Dashboard
1. 访问 [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. 选择你的项目：`kfkrgafvsribdynvitth`

## 步骤2：打开SQL Editor
1. 在左侧菜单中点击 "SQL Editor"
2. 点击 "New query"

## 步骤3：执行以下SQL语句

```sql
-- 创建 CreditLedger 表
CREATE TABLE IF NOT EXISTS "CreditLedger" (
  "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "userId" TEXT NOT NULL,
  "delta" INTEGER NOT NULL,
  "reason" TEXT NOT NULL,
  "ref" TEXT
);

-- 创建 GenerationJob 表
CREATE TABLE IF NOT EXISTS "GenerationJob" (
  "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "userId" TEXT NOT NULL,
  "prompt" TEXT NOT NULL,
  "mode" TEXT NOT NULL,
  "latencyMs" INTEGER NOT NULL,
  "success" BOOLEAN NOT NULL DEFAULT true
);

-- 创建索引以提高查询性能
CREATE INDEX IF NOT EXISTS "CreditLedger_userId_idx" ON "CreditLedger"("userId");
CREATE INDEX IF NOT EXISTS "CreditLedger_createdAt_idx" ON "CreditLedger"("createdAt");
CREATE INDEX IF NOT EXISTS "GenerationJob_userId_idx" ON "GenerationJob"("userId");
CREATE INDEX IF NOT EXISTS "GenerationJob_createdAt_idx" ON "GenerationJob"("createdAt");
```

## 步骤4：验证表创建成功
1. 在左侧菜单中点击 "Table Editor"
2. 你应该能看到新创建的 `CreditLedger` 和 `GenerationJob` 表

## 步骤5：启用积分记录功能
创建表后，需要取消注释以下文件中的积分记录代码：

1. **app/api/generate/route.js** - 取消注释积分记录部分
2. **app/api/credits/use/route.js** - 取消注释积分记录部分  
3. **app/api/vertex/imagine/route.js** - 取消注释积分记录部分
4. **app/api/vertex/edit/route.js** - 取消注释积分记录部分
5. **app/api/ledger/route.ts** - 取消注释积分记录查询部分
6. **app/api/bonus/route.ts** - 取消注释积分记录部分
7. **app/api/stripe/webhook/route.js** - 取消注释积分记录部分

## 完成后的功能
- ✅ 积分使用记录
- ✅ 登录奖励记录  
- ✅ 支付积分记录
- ✅ 任务生成记录
- ✅ 积分历史查询
