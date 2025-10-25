import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    const { count, error } = await supabase
      .from('User')
      .select('*', { count: 'exact', head: true });
    
    if (error) {
      throw new Error(error.message);
    }
    
    return NextResponse.json({ ok: true, userCount: count || 0 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
