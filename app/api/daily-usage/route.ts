import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { supabase } from "@/lib/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // 获取用户ID
    const jar = await cookies();
    const uid = jar.get('uid')?.value;
    if (!uid) {
      return NextResponse.json({ error: "No session found" }, { status: 401 });
    }

    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    
    // 检查用户积分
    const { data: user, error: userError } = await supabase
      .from('User')
      .select('credits')
      .eq('id', uid)
      .single();

    if (userError || !user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // 如果用户积分大于等于100，认为是付费用户
    if (user.credits >= 100) {
      return NextResponse.json({ 
        isPaidUser: true,
        credits: user.credits,
        dailyLimit: Infinity,
        usedToday: 0,
        remaining: Infinity
      });
    }

    // 免费用户：检查今日使用次数
    const { data: todayUsage, error: usageError } = await supabase
      .from('CreditLedger')
      .select('*')
      .eq('userId', uid)
      .eq('reason', 'usage:ratio16-edit')
      .gte('createdAt', `${today}T00:00:00.000Z`)
      .lt('createdAt', `${today}T23:59:59.999Z`);

    if (usageError) {
      return NextResponse.json({ error: "Failed to check usage" }, { status: 500 });
    }

    const usedToday = todayUsage?.length || 0;
    const dailyLimit = 3;
    const remaining = Math.max(0, dailyLimit - usedToday);

    return NextResponse.json({
      isPaidUser: false,
      credits: user.credits,
      dailyLimit,
      usedToday,
      remaining,
      resetTime: new Date(new Date().setHours(23, 59, 59, 999)).toISOString()
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
