// app/api/credits/use/route.js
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
      return NextResponse.json({ ok: false, error: 'No uid cookie. Visit /api/session first.' }, { status: 400 });
    }

    const { amount } = await request.json().catch(() => ({ amount: 1 }));
    const spend = Number.isFinite(amount) ? Math.max(1, Math.min(1000, Math.floor(amount))) : 1;

    let newBalance = null;

    // 使用Supabase进行事务操作
    // 1. 先检查用户当前积分
    const { data: user, error: userError } = await supabase
      .from('User')
      .select('credits')
      .eq('id', uid)
      .single();

    if (userError) {
      throw new Error('User not found');
    }

    if (user.credits < spend) {
      throw new Error('INSUFFICIENT_CREDITS');
    }

    // 2. 更新用户积分
    const { data: updatedUser, error: updateError } = await supabase
      .from('User')
      .update({ 
        credits: user.credits - spend,
        updatedAt: new Date().toISOString()
      })
      .eq('id', uid)
      .select('credits')
      .single();

    if (updateError) {
      throw new Error(updateError.message);
    }

    // 3. 创建积分记录
    const { error: ledgerError } = await supabase
      .from('CreditLedger')
      .insert({
        userId: uid,
        delta: -spend,
        reason: 'usage:generate',
        createdAt: new Date().toISOString()
      });

    if (ledgerError) {
      throw new Error(ledgerError.message);
    }

    newBalance = updatedUser.credits;

    return NextResponse.json({ ok: true, credits: newBalance });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    const status = msg === 'INSUFFICIENT_CREDITS' ? 402 : 500; // 402 = Payment Required (nice semantic)
    return NextResponse.json({ ok: false, error: msg }, { status });
  }
}
