// 安全监控和日志系统
import { NextResponse } from 'next/server';

// 安全事件类型
const SECURITY_EVENTS = {
  AUTH_FAILURE: 'auth_failure',
  RATE_LIMIT_EXCEEDED: 'rate_limit_exceeded',
  SUSPICIOUS_ACTIVITY: 'suspicious_activity',
  PAYMENT_FRAUD: 'payment_fraud',
  DATA_BREACH: 'data_breach',
  API_ABUSE: 'api_abuse'
};

// 日志记录器
export class SecurityLogger {
  static log(event, details = {}) {
    const logEntry = {
      timestamp: new Date().toISOString(),
      event,
      details,
      ip: details.ip || 'unknown',
      userAgent: details.userAgent || 'unknown',
      userId: details.userId || 'anonymous'
    };
    
    // 生产环境使用结构化日志
    if (process.env.NODE_ENV === 'production') {
      console.log(JSON.stringify(logEntry));
    } else {
      console.warn(`Security Event: ${event}`, logEntry);
    }
    
    // 发送到监控服务（如Sentry）
    if (process.env.SENTRY_DSN) {
      // 这里可以集成Sentry或其他监控服务
    }
  }
  
  static logAuthFailure(ip, userAgent, reason) {
    this.log(SECURITY_EVENTS.AUTH_FAILURE, {
      ip,
      userAgent,
      reason,
      severity: 'high'
    });
  }
  
  static logRateLimitExceeded(ip, userAgent, endpoint) {
    this.log(SECURITY_EVENTS.RATE_LIMIT_EXCEEDED, {
      ip,
      userAgent,
      endpoint,
      severity: 'medium'
    });
  }
  
  static logSuspiciousActivity(ip, userAgent, activity) {
    this.log(SECURITY_EVENTS.SUSPICIOUS_ACTIVITY, {
      ip,
      userAgent,
      activity,
      severity: 'high'
    });
  }
}

// 异常检测
export class AnomalyDetector {
  static detectSuspiciousPatterns(req) {
    const ip = req.ip || req.headers.get('x-forwarded-for') || 'unknown';
    const userAgent = req.headers.get('user-agent') || 'unknown';
    const path = req.url;
    
    // 检测可疑的请求模式
    const suspiciousPatterns = [
      /\.\./,  // 路径遍历
      /<script/i,  // XSS尝试
      /union.*select/i,  // SQL注入
      /eval\(/i,  // 代码注入
      /javascript:/i,  // JavaScript协议
    ];
    
    const fullUrl = req.url;
    for (const pattern of suspiciousPatterns) {
      if (pattern.test(fullUrl)) {
        SecurityLogger.logSuspiciousActivity(ip, userAgent, `Suspicious pattern detected: ${pattern}`);
        return true;
      }
    }
    
    return false;
  }
  
  static detectBruteForce(ip, userAgent) {
    // 这里可以实现暴力破解检测逻辑
    // 例如：记录失败的登录尝试，检测频率
    return false;
  }
}

// 安全中间件
export function securityMiddleware(req) {
  const ip = req.ip || req.headers.get('x-forwarded-for') || 'unknown';
  const userAgent = req.headers.get('user-agent') || 'unknown';
  
  // 检测异常模式
  if (AnomalyDetector.detectSuspiciousPatterns(req)) {
    return NextResponse.json(
      { error: 'Request blocked for security reasons' },
      { status: 403 }
    );
  }
  
  // 检测暴力破解
  if (AnomalyDetector.detectBruteForce(ip, userAgent)) {
    return NextResponse.json(
      { error: 'Too many failed attempts' },
      { status: 429 }
    );
  }
  
  return null;
}

export { SECURITY_EVENTS };
