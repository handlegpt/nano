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

-- 添加外键约束（如果需要的话）
-- ALTER TABLE "CreditLedger" ADD CONSTRAINT "CreditLedger_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id");
-- ALTER TABLE "GenerationJob" ADD CONSTRAINT "GenerationJob_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id");

-- 创建索引以提高查询性能
CREATE INDEX IF NOT EXISTS "CreditLedger_userId_idx" ON "CreditLedger"("userId");
CREATE INDEX IF NOT EXISTS "CreditLedger_createdAt_idx" ON "CreditLedger"("createdAt");
CREATE INDEX IF NOT EXISTS "GenerationJob_userId_idx" ON "GenerationJob"("userId");
CREATE INDEX IF NOT EXISTS "GenerationJob_createdAt_idx" ON "GenerationJob"("createdAt");
