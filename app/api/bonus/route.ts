// app/api/bonus/route.ts
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { supabase } from '@/lib/supabase'
import { randomUUID } from 'crypto'

export const runtime = 'nodejs'

export async function POST() {
  try {
    const jar = await cookies()
    let uid = jar.get('uid')?.value || ''
    if (!uid) {
      uid = randomUUID()
      jar.set('uid', uid, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 365 })
      // 确保用户存在
      const now = new Date().toISOString()
      const { error: userError } = await supabase
        .from('User')
        .insert({
          id: uid,
          credits: 25,
          plan: 'free',
          createdAt: now,
          updatedAt: now
        })
      
      if (userError && userError.code !== '23505') { // 忽略重复插入错误
        throw new Error(userError.message)
      }
    }

    // 检查是否已经给过登录奖励
    const { data: already, error: checkError } = await supabase
      .from('CreditLedger')
      .select('id')
      .eq('userId', uid)
      .eq('reason', 'login_bonus')
      .limit(1)

    if (checkError) {
      throw new Error(checkError.message)
    }

    if (already && already.length > 0) {
      // 已经给过奖励，返回当前积分
      const { data: user, error: userError } = await supabase
        .from('User')
        .select('credits')
        .eq('id', uid)
        .single()

      if (userError) {
        throw new Error(userError.message)
      }

      return NextResponse.json({ ok: true, credits: user?.credits ?? null, granted: false })
    }

    // 给用户增加2积分并记录到积分记录
    // 1. 先获取当前积分
    const { data: currentUser, error: getUserError } = await supabase
      .from('User')
      .select('credits')
      .eq('id', uid)
      .single()

    if (getUserError) {
      throw new Error(getUserError.message)
    }

    const newCredits = currentUser.credits + 2

    // 2. 更新用户积分
    const { data: updatedUser, error: updateError } = await supabase
      .from('User')
      .update({
        credits: newCredits,
        updatedAt: new Date().toISOString()
      })
      .eq('id', uid)
      .select('credits')
      .single()

    if (updateError) {
      throw new Error(updateError.message)
    }

    // 3. 创建积分记录
    const { error: ledgerError } = await supabase
      .from('CreditLedger')
      .insert({
        userId: uid,
        delta: 2,
        reason: 'login_bonus',
        ref: null,
        createdAt: new Date().toISOString()
      })

    if (ledgerError) {
      throw new Error(ledgerError.message)
    }

    return NextResponse.json({ ok: true, credits: updatedUser.credits, granted: true })
  } catch (e) {
    return NextResponse.json({ ok: false, error: (e as Error)?.message || String(e) }, { status: 500 })
  }
}

