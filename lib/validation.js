// 输入验证和安全清理
import DOMPurify from 'isomorphic-dompurify';

export function validatePrompt(prompt) {
  if (!prompt || typeof prompt !== 'string') {
    throw new Error('Invalid prompt');
  }
  
  // 长度限制
  if (prompt.length > 1000) {
    throw new Error('Prompt too long');
  }
  
  // 清理HTML标签
  const cleanPrompt = DOMPurify.sanitize(prompt, { 
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: []
  });
  
  // 检查恶意内容
  const maliciousPatterns = [
    /<script/i,
    /javascript:/i,
    /on\w+\s*=/i,
    /eval\(/i,
    /expression\(/i
  ];
  
  for (const pattern of maliciousPatterns) {
    if (pattern.test(cleanPrompt)) {
      throw new Error('Invalid content detected');
    }
  }
  
  return cleanPrompt.trim();
}

export function validateImageDataUrl(dataUrl) {
  if (!dataUrl || typeof dataUrl !== 'string') {
    throw new Error('Invalid image data');
  }
  
  // 检查数据URL格式
  if (!dataUrl.startsWith('data:image/')) {
    throw new Error('Invalid image format');
  }
  
  // 检查允许的图片类型
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  const typeMatch = dataUrl.match(/^data:image\/([^;]+)/);
  
  if (!typeMatch || !allowedTypes.includes(`image/${typeMatch[1]}`)) {
    throw new Error('Unsupported image type');
  }
  
  // 检查文件大小（base64编码后的大小）
  const base64Data = dataUrl.split(',')[1];
  const sizeInBytes = (base64Data.length * 3) / 4;
  const maxSize = 10 * 1024 * 1024; // 10MB
  
  if (sizeInBytes > maxSize) {
    throw new Error('Image too large');
  }
  
  return dataUrl;
}

export function sanitizeUserInput(input) {
  if (typeof input !== 'string') {
    return '';
  }
  
  return DOMPurify.sanitize(input, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: []
  }).trim();
}
