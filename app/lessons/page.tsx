import Link from 'next/link';

const lessons = [
  { id: 1, title: 'Типы данных в C#', description: 'Разбираем int, float, string, bool и другие типы на примерах из Unity.' },
  { id: 2, title: 'Арифметика в C#', description: 'Операции +, -, *, /, %, инкремент, декремент и приоритет вычислений.' },
  { id: 3, title: 'Условные выражения', description: 'Операции сравнения (==, <, >) и логические операторы (&&, ||, !).' },
  { id: 4, title: 'Циклы', description: 'for, foreach, while, do...while, break и continue.' },
  { id: 5, title: 'Методы', description: 'Создаём свои методы, параметры, возвращаемые значения.' },
  { id: 6, title: 'Массивы и списки', description: 'Скоро будет доступно.', locked: true },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900 antialiased">
      
      {/* Навигация */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-8 max-w-7xl mx-auto border-b border-slate-100">
        <div className="text-lg font-semibold tracking-tight">
          CSharp<span className="text-slate-400">.Learn</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/lessons" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            C# &rarr;
          </Link>
          <Link href="/unity" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            Unity &rarr;
          </Link>
        </div>
      </nav>

      {/* Главный экран */}
      <section className="px-6 md:px-12 py-24 md:py-32 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-8">
          Основы C# с примерами из Unity
        </h1>
        <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-2xl leading-relaxed">
          Освойте фундамент объектно-ориентированного программирования без скучной зубрежки. 
          Мы разбираем классы, конструкторы и методы C#, подкрепляя каждую теорию наглядными 
          примерами из Unity.
        </p>
        <Link
          href="/lessons"
          className="inline-flex items-center bg-slate-900 text-white px-6 py-3 rounded-md text-base font-medium hover:bg-slate-800 transition-colors"
        >
          Начать обучение
        </Link>
      </section>

      {/* Блок преимуществ */}
      <section className="px-6 md:px-12 py-20 max-w-7xl mx-auto border-t border-slate-100">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          
          <div className="space-y-4">
            <span className="text-sm font-mono text-slate-400">01</span>
            <h3 className="text-lg font-semibold">Понятная теория</h3>
            <p className="text-slate-600 leading-relaxed">
              Разбираем сложные концепции ООП простым языком, адаптированным для школьников и студентов.
            </p>
          </div>
          
          <div className="space-y-4">
            <span className="text-sm font-mono text-slate-400">02</span>
            <h3 className="text-lg font-semibold">Практика в Unity</h3>
            <p className="text-slate-600 leading-relaxed">
              Каждая тема подкрепляется видеоуроками, где мы пишем код и сразу видим результат в редакторе.
            </p>
          </div>
          
          <div className="space-y-4">
            <span className="text-sm font-mono text-slate-400">03</span>
            <h3 className="text-lg font-semibold">Чистый код</h3>
            <p className="text-slate-600 leading-relaxed">
              Учимся писать правильные классы и конструкторы, используя стандарты настоящих разработчиков.
            </p>
          </div>

        </div>
      </section>

      {/* Программа курса */}
      <section className="px-6 md:px-12 py-20 max-w-4xl mx-auto border-t border-slate-100">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-10">Программа курса</h2>

        <div className="border-t border-slate-200">
          {lessons.map((lesson) => (
            <article key={lesson.id} className="border-b border-slate-200 py-8 flex items-start justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm font-mono text-slate-400">{String(lesson.id).padStart(2, '0')}</span>
                  {lesson.locked && <span className="text-xs px-2 py-0.5 bg-slate-100 text-slate-500 rounded">В разработке</span>}
                </div>
                <h3 className="text-xl font-semibold mb-2">{lesson.title}</h3>
                <p className="text-slate-600">{lesson.description}</p>
              </div>
              <div className="shrink-0 pt-1">
                {lesson.locked ? (
                  <span className="text-sm text-slate-400">—</span>
                ) : (
                  <Link href={`/lessons/${lesson.id}`} className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
                    Открыть &rarr;
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center text-center">
          <p className="text-slate-600 mb-6 max-w-md leading-relaxed">
            Это только начало. Курс постоянно пополняется новыми уроками — от основ до продвинутых тем по ООП и Unity.
          </p>
          <Link
            href="/lessons"
            className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
          >
            Смотреть все уроки &rarr;
          </Link>
        </div>
      </section>

      {/* Форма обратной связи */}
      <section className="px-6 md:px-12 py-20 max-w-4xl mx-auto border-t border-slate-100">
        <h2 className="text-3xl font-bold tracking-tight mb-4 text-center">Написать автору</h2>
        <p className="text-center text-slate-600 mb-10">Нашёл ошибку или есть идея для урока? Напиши.</p>

        <form
          action="/api/messages"
          method="POST"
          className="space-y-4 max-w-xl mx-auto"
        >
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Имя</label>
            <input
              type="text"
              name="name"
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-md text-sm"
              placeholder="Как тебя зовут?"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-md text-sm"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Сообщение</label>
            <textarea
              name="message"
              required
              rows={4}
              className="w-full px-4 py-2 border border-slate-300 rounded-md text-sm resize-none"
              placeholder="Ошибка, идея или вопрос..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700"
          >
            Отправить
          </button>
        </form>
      </section>

      {/* Подвал */}
      <footer className="px-6 md:px-12 py-10 max-w-7xl mx-auto border-t border-slate-100 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 gap-4">
        <p>© 2026 CSharp.Learn. Учебный проект.</p>
        
        <a 
          href="https://t.me/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="font-medium text-slate-600 hover:text-blue-600 transition-colors"
        >
          Связаться в Telegram →
        </a>
      </footer>
    </main>
  );
}