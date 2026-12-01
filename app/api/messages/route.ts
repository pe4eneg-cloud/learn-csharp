import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const message = formData.get('message') as string;

  const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!telegramToken || !chatId) {
    console.error('Missing env vars');
    return NextResponse.json({ success: false }, { status: 500 });
  }

  const text = `📩 Новое сообщение от ${name}\n\n📧 Email: ${email}\n\n💬 Сообщение:\n${message}`;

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
      return NextResponse.json({ success: false }, { status: 500 });
    }

    return NextResponse.redirect(new URL('/thanks', request.url), 303);
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}