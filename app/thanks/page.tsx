import Link from 'next/link';

export default function ThanksPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 flex items-center justify-center px-8">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-6">🎉</div>
        <h1 className="text-3xl font-bold mb-4">Спасибо за отзыв!</h1>
        <p className="text-slate-600 mb-8">
          Твоё сообщение отправлено. Мы прочитаем его и учтём в следующих уроках.
        </p>
        <Link
          href="/"
          className="inline-block bg-slate-900 text-white px-6 py-3 rounded-md font-medium hover:bg-slate-800 transition-colors"
        >
          Вернуться на главную
        </Link>
      </div>
    </main>
  );
}