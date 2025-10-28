import { NextResponse } from "next/server";
import { editTo16x9 } from "@/lib/ratio16/gemini";
import { cookies } from "next/headers";
import { supabase } from "@/lib/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// 检查免费用户每日限制
async function checkDailyLimit(uid: string): Promise<{ allowed: boolean; remaining: number }> {
  const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  
  // 检查用户是否是免费用户（积分少于100认为是免费用户）
  const { data: user, error: userError } = await supabase
    .from('User')
    .select('credits')
    .eq('id', uid)
    .single();

  if (userError || !user) {
    return { allowed: false, remaining: 0 };
  }

  // 如果用户积分大于等于100，认为是付费用户，不限制
  if (user.credits >= 100) {
    return { allowed: true, remaining: Infinity };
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
    return { allowed: false, remaining: 0 };
  }

  const usedToday = todayUsage?.length || 0;
  const remaining = Math.max(0, 3 - usedToday);
  
  return { allowed: remaining > 0, remaining };
}

// 记录使用
async function recordUsage(uid: string): Promise<void> {
  await supabase
    .from('CreditLedger')
    .insert({
      userId: uid,
      delta: 0, // 免费用户不扣除积分
      reason: 'usage:ratio16-edit',
      createdAt: new Date().toISOString()
    });
}

export async function POST(req: Request) {
  try {
    // 获取用户ID
    const jar = await cookies();
    const uid = jar.get('uid')?.value;
    if (!uid) {
      return NextResponse.json({ error: "No session found. Please refresh the page." }, { status: 401 });
    }

    // 检查每日限制
    const { allowed, remaining } = await checkDailyLimit(uid);
    if (!allowed) {
      return NextResponse.json({ 
        error: "Daily limit reached", 
        message: "Free users can only use this feature 3 times per day. Please upgrade to continue.",
        remaining: 0
      }, { status: 429 });
    }

    const { imageDataUrl, prompt } = await req.json();
    if (!imageDataUrl || !prompt) {
      return NextResponse.json({ error: "Missing imageDataUrl or prompt" }, { status: 400 });
    }
    if (typeof imageDataUrl !== "string" || !imageDataUrl.startsWith("data:image/")) {
      return NextResponse.json({ error: "imageDataUrl must be a data URL (data:image/...;base64,...)" }, { status: 400 });
    }

    // 执行图片编辑
    const out = await editTo16x9(imageDataUrl, prompt);
    
    // 记录使用
    await recordUsage(uid);

    return NextResponse.json({ 
      imageDataUrl: out, 
      remaining: remaining - 1,
      message: remaining - 1 > 0 ? `You have ${remaining - 1} uses remaining today.` : "This was your last free use today."
    }, { status: 200 });
  } catch (e: any) {
    const raw = e?.response?.data || e?.error || e;
    const str = typeof raw === "string" ? raw : JSON.stringify(raw);
    let status = 500;
    let retry = 0;
    try {
      const obj = typeof raw === "object" ? raw : JSON.parse(str);
      const code = obj?.error?.code || obj?.code;
      if (code === 429) {
        status = 429;
        const rd = obj?.error?.details?.find?.((d: any) => d["@type"]?.includes("RetryInfo"))?.retryDelay
                 || obj?.retryDelay;
        if (typeof rd === "string" && rd.endsWith("s")) retry = parseInt(rd.replace("s",""), 10) || 30;
      }
    } catch {}
    const res = NextResponse.json({ error: "editTo16x9 failed", details: str?.slice(0, 2000) }, { status });
    if (retry) res.headers.set("Retry-After", String(retry));
    return res;
  }
}
