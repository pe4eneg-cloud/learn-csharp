// Простой rate limiter на основе IP
// Хранит счётчик запросов в памяти сервера
interface RateLimitRecord {
  count: number;
  resetTime: number;
}
const requestCounts = new Map<string, RateLimitRecord>();
// Очистка старых записей каждые 5 минут (чтобы Map не рос бесконечно)
setInterval(() => {
  const now = Date.now();
  for (const [ip, record] of requestCounts.entries()) {
    if (now > record.resetTime) {
      requestCounts.delete(ip);
    }
  }
}, 5 * 60 * 1000);
export function checkRateLimit(
  ip: string,
  maxRequests: number = 3,
  windowMs: number = 60 * 1000 // 1 минута по умолчанию
): { success: boolean; remaining: number; resetTime: number } {
  const now = Date.now();
  const record = requestCounts.get(ip);
  // Если записи нет или окно истекло — создаём новую
  if (!record || now > record.resetTime) {
    requestCounts.set(ip, {
      count: 1,
      resetTime: now + windowMs,
    });
    return {
      success: true,
      remaining: maxRequests - 1,
      resetTime: now + windowMs,
    };
  }
  // Если лимит исчерпан
  if (record.count >= maxRequests) {
    return {
      success: false,
      remaining: 0,
      resetTime: record.resetTime,
    };
  }
  // Увеличиваем счётчик
  record.count++;
  return {
    success: true,
    remaining: maxRequests - record.count,
    resetTime: record.resetTime,
  };
}