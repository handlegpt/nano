// app/api/ledger/route.ts
import { NextResponse } from 'next/server';
import { cookies, headers } from 'next/headers';
import { supabase } from '@/lib/supabase';
import { createClient } from '@supabase/supabase-js'

export const runtime = 'nodejs';

export async function GET(req: Request) {
  try {
    const jar = await cookies();
    const hdrs = await headers();
    const authHeader = hdrs.get('authorization') || ''
    const m = /^(Bearer)\s+(.+)$/i.exec(authHeader)
    const accessToken = m?.[2] || ''

    // Prefer Supabase auth user id as canonical id when available
    let uid = ''
    if (accessToken) {
      const supabaseAuth = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || '', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '')
      const { data: { user } } = await supabaseAuth.auth.getUser(accessToken)
      if (user?.id) uid = user.id
    }
    if (!uid) uid = jar.get('uid')?.value || ''
    if (!uid) return NextResponse.json({ ok: false, error: 'No user id available.' }, { status: 400 })

    // 获取用户信息
    const { data: user, error: userError } = await supabase
      .from('User')
      .select('id, credits, plan')
      .eq('id', uid)
      .single();

    if (userError) {
      throw new Error(userError.message);
    }

    // Pagination (offset-based)
    const url = new URL(req.url)
    const page = Math.max(1, parseInt(url.searchParams.get('page') || '1', 10))
    const pageSize = Math.min(50, Math.max(1, parseInt(url.searchParams.get('pageSize') || '10', 10)))
    const skip = (page - 1) * pageSize
    const take = pageSize + 1 // fetch one extra to determine hasMore

    // 获取积分记录
    const { data: items, error: ledgerError } = await supabase
      .from('CreditLedger')
      .select('createdAt, delta, reason, ref')
      .eq('userId', uid)
      .order('createdAt', { ascending: false })
      .range(skip, skip + take - 1);

    if (ledgerError) {
      throw new Error(ledgerError.message);
    }

    const hasMore = items && items.length > pageSize
    const ledgers = hasMore ? items.slice(0, pageSize) : items

    return NextResponse.json({ ok: true, user, ledgers, page, pageSize, hasMore });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
