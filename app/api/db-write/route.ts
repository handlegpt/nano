// app/api/db-write/route.ts
import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const runtime = 'nodejs';

export async function GET() {
  try {
    // 创建新用户
    const now = new Date().toISOString();
    const { data: user, error: userError } = await supabase
      .from('User')
      .insert({
        id: crypto.randomUUID(),
        plan: 'free',
        credits: 25,
        createdAt: now,
        updatedAt: now,
      })
      .select('id, credits, createdAt')
      .single();

    if (userError) {
      throw new Error(userError.message);
    }

    // 统计总用户数
    const { count: userCount, error: countError } = await supabase
      .from('User')
      .select('*', { count: 'exact', head: true });

    if (countError) {
      throw new Error(countError.message);
    }

    return NextResponse.json({ ok: true, user, userCount });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
