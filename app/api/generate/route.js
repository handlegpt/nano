// app/api/generate/route.js
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { supabase } from '@/lib/supabase';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    const jar = await cookies();
    const uid = jar.get('uid')?.value;
    if (!uid) {
      return NextResponse.json(
        { ok: false, error: 'No uid cookie. Visit /api/session first.' },
        { status: 400 }
      );
    }

    const { prompt } = await request.json().catch(() => ({ prompt: '' }));
    const spend = 1;

    let newBalance = null;

    // 检查用户计划和积分
    const { data: user, error: userError } = await supabase
      .from('User')
      .select('credits, plan')
      .eq('id', uid)
      .single();

    if (userError) {
      return NextResponse.json({ ok: false, error: 'USER_NOT_FOUND' }, { status: 400 });
    }

    if (user.plan === 'pro-monthly') {
      // 订阅用户：允许使用而不扣除积分
      newBalance = user.credits;
    } else {
      // 检查积分是否足够
      if (user.credits < spend) {
        return NextResponse.json({ ok: false, error: 'INSUFFICIENT_CREDITS' }, { status: 402 });
      }

      // 扣除积分
      const newCredits = user.credits - spend;
      const { data: updatedUser, error: updateError } = await supabase
        .from('User')
        .update({
          credits: newCredits,
          updatedAt: new Date().toISOString()
        })
        .eq('id', uid)
        .select('credits')
        .single();

      if (updateError) {
        throw new Error(updateError.message);
      }

      // 记录积分使用
      const { error: ledgerError } = await supabase
        .from('CreditLedger')
        .insert({
          userId: uid,
          delta: -spend,
          reason: 'usage:generate',
          ref: null,
          createdAt: new Date().toISOString()
        });

      if (ledgerError) {
        throw new Error(ledgerError.message);
      }

      newBalance = updatedUser.credits;
    }

    // Demo image service (deterministic by seed). We'll swap this for a real model later.
    const seed = encodeURIComponent((prompt || 'banana').slice(0, 64));
    const imageUrl = `https://picsum.photos/seed/${seed}/1024/1024`;

    return NextResponse.json({ ok: true, imageUrl, credits: newBalance });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    const status = msg === 'INSUFFICIENT_CREDITS' ? 402 : 500;
    return NextResponse.json({ ok: false, error: msg }, { status });
  }
}
