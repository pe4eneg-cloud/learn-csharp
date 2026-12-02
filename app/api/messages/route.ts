import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit } from '@/lib/rateLimit';

export async function POST(request: NextRequest) {
  // 1. Получаем IP клиента
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown';

  // 2. Проверяем rate limit (3 запроса в минуту)
  const rateLimit = checkRateLimit(ip, 3, 60 * 1000);

  if (!rateLimit.success) {
    const secondsLeft = Math.ceil((rateLimit.resetTime - Date.now()) / 1000);
    return NextResponse.json(
      { error: `Слишком много запросов. Попробуй через ${secondsLeft} сек.` },
      {
        status: 429,
        headers: {
          'Retry-After': String(secondsLeft),
        },
      }
    );
  }

  // 3. Читаем данные формы
  const formData = await request.formData();
  const name = (formData.get('name') as string)?.trim();
  const email = (formData.get('email') as string)?.trim();
  const message = (formData.get('message') as string)?.trim();

  // 4. Валидация
  if (!name || name.length < 2 || name.length > 50) {
    return NextResponse.json({ error: 'Имя должно быть от 2 до 50 символов' }, { status: 400 });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email) || email.length > 100) {
    return NextResponse.json({ error: 'Неверный email' }, { status: 400 });
  }

  if (!message || message.length < 5 || message.length > 1000) {
    return NextResponse.json({ error: 'Сообщение должно быть от 5 до 1000 символов' }, { status: 400 });
  }

  // 5. Очищаем от HTML-тегов (защита от XSS)
  const sanitize = (text: string) => text.replace(/<[^>]*>/g, '');
  const cleanName = sanitize(name);
  const cleanEmail = sanitize(email);
  const cleanMessage = sanitize(message);

  // 6. Отправляем в Telegram
  const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!telegramToken || !chatId) {
    console.error('Missing env vars');
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }

  const text =
    `📩 Новое сообщение\n\n` +
    `👤 Имя: ${cleanName}\n` +
    `📧 Email: ${cleanEmail}\n` +
    `💬 Сообщение:\n${cleanMessage}\n\n` +
    `⏱ Осталось попыток: ${rateLimit.remaining}/3`;

  try {
    const response = await fetch(`https://api.telegram.org/bot${telegramToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
      }),
    });

    if (!response.ok) {
      console.error('Telegram error:', await response.text());
      return NextResponse.json({ error: 'Не удалось отправить' }, { status: 500 });
    }

    return NextResponse.redirect(new URL('/thanks', request.url), 303);
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}