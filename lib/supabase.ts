import { createClient } from '@supabase/supabase-js'

// Supabase配置
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// 创建Supabase客户端
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// 检查Supabase是否已正确配置
export const isSupabaseConfigured = (): boolean => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  
  return Boolean(url && url !== '' && key && key !== '')
}

// 数据库类型定义
export interface User {
  id: string
  createdAt: string
  updatedAt: string
  email?: string
  stripeId?: string
  credits: number
  plan: string
  ghlContactId?: string
}

export interface GenerationJob {
  id: string
  createdAt: string
  userId: string
  prompt: string
  mode: string
  latencyMs: number
  success: boolean
}

export interface CreditLedger {
  id: string
  createdAt: string
  userId: string
  delta: number
  reason: string
  ref?: string
}
