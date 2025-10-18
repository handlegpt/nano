// 速率限制中间件
import { NextResponse } from 'next/server';

const rateLimitMap = new Map();

export function rateLimit(limit = 10, windowMs = 60000) {
  return (req) => {
    const ip = req.ip || req.headers.get('x-forwarded-for') || 'unknown';
    const now = Date.now();
    const windowStart = now - windowMs;
    
    // 清理过期记录
    if (rateLimitMap.has(ip)) {
      const requests = rateLimitMap.get(ip).filter(time => time > windowStart);
      rateLimitMap.set(ip, requests);
    }
    
    const requests = rateLimitMap.get(ip) || [];
    
    if (requests.length >= limit) {
      return NextResponse.json(
        { error: 'Too many requests' },
        { status: 429 }
      );
    }
    
    requests.push(now);
    rateLimitMap.set(ip, requests);
    
    return null;
  };
}
