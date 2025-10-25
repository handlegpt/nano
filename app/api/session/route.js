// =============================================================
// FILE: app/api/session/route.js - 简化版本使用Supabase
// PURPOSE: Create/fetch anonymous session via uid cookie.
// =============================================================

import { NextResponse } from 'next/server'
import { cookies as cookieStore, headers as getHeaders } from 'next/headers'
import { randomUUID } from 'crypto'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '', 
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
)

export async function GET() {
  const jar = await cookieStore()
  const hdrs = await getHeaders()
  const authHeader = hdrs.get('authorization') || ''
  const m = /^(Bearer)\s+(.+)$/i.exec(authHeader)
  const accessToken = m?.[2] || ''

  let cookieUid = jar.get('uid')?.value || ''

  // Resolve canonical id via Supabase auth when available
  let canonicalId = ''
  if (accessToken) {
    const { data: { user: authUser } } = await supabase.auth.getUser(accessToken)
    if (authUser?.id) canonicalId = authUser.id
  }

  // Ensure we have some uid
  if (!cookieUid && !canonicalId) {
    cookieUid = randomUUID()
    jar.set('uid', cookieUid, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 365 })
  }

  // Case 1: Not authenticated -> operate strictly on cookie uid
  if (!canonicalId) {
    const uid = cookieUid
    
    // 查找用户
    const { data: user, error: findError } = await supabase
      .from('User')
      .select('*')
      .eq('id', uid)
      .single()
    
    if (findError && findError.code === 'PGRST116') {
      // 用户不存在，创建新用户
      const now = new Date().toISOString()
      const { data: newUser, error: createError } = await supabase
        .from('User')
        .insert({ 
          id: uid, 
          credits: 25,
          createdAt: now,
          updatedAt: now
        })
        .select('*')
        .single()
      
      if (createError) {
        return NextResponse.json({ ok: false, error: createError.message }, { status: 500 })
      }
      
      return NextResponse.json({ ok: true, uid, balance: newUser.credits })
    }
    
    if (findError) {
      return NextResponse.json({ ok: false, error: findError.message }, { status: 500 })
    }
    
    return NextResponse.json({ ok: true, uid, balance: user.credits })
  }

  // Case 2: Authenticated -> set canonical cookie and return canonical balance
  const { data: canonical, error: findCanonicalError } = await supabase
    .from('User')
    .select('*')
    .eq('id', canonicalId)
    .single()
  
  if (findCanonicalError && findCanonicalError.code === 'PGRST116') {
    // 创建认证用户
    const now = new Date().toISOString()
    const { data: newCanonical, error: createCanonicalError } = await supabase
      .from('User')
      .insert({ 
        id: canonicalId, 
        credits: 25,
        createdAt: now,
        updatedAt: now
      })
      .select('*')
      .single()
    
    if (createCanonicalError) {
      return NextResponse.json({ ok: false, error: createCanonicalError.message }, { status: 500 })
    }
    
    // 设置cookie
    jar.set('uid', canonicalId, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 365 })
    return NextResponse.json({ ok: true, uid: canonicalId, balance: newCanonical.credits })
  }
  
  if (findCanonicalError) {
    return NextResponse.json({ ok: false, error: findCanonicalError.message }, { status: 500 })
  }
  
  // 设置cookie
  jar.set('uid', canonicalId, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 365 })
  return NextResponse.json({ ok: true, uid: canonicalId, balance: canonical.credits })
}