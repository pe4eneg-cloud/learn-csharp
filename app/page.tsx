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
    <main className="min-h-screen bg-[#FFEEE0] text-[#4A3728] antialiased">

      {/* Навигация — тёмно-синяя плашка */}
      <nav className="bg-[#25344F]">
        <div className="flex flex-wrap items-center justify-between px-6 md:px-12 py-4 max-w-7xl mx-auto gap-3">
          <Link href="/" className="bg-white text-[#25344F] font-heading text-sm font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded">
            CSharp.Learn
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/lessons"
              className="btn-shimmer bg-[#D8B993] text-[#25344F] px-4 py-2 rounded-md text-sm font-semibold hover:bg-[#E5C9A3] transition-colors"
            >
              C# →
            </Link>
            <Link
              href="/unity"
              className="btn-shimmer bg-[#D8B993] text-[#25344F] px-4 py-2 rounded-md text-sm font-semibold hover:bg-[#E5C9A3] transition-colors"
            >
              Unity →
            </Link>
            <Link
              href="/inventory"
              className="btn-shimmer bg-[#D8B993] text-[#25344F] px-4 py-2 rounded-md text-sm font-semibold hover:bg-[#E5C9A3] transition-colors"
            >
              Инвентарь →
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero — tan-карточка */}
      <section className="px-6 md:px-12 py-12 max-w-5xl mx-auto">
        <div className="bg-[#D8B993] rounded-2xl p-10 md:p-16">
          <h1 className="text-4xl md:text-6xl leading-[1.05] mb-6 text-[#25344F]">
            Основы C# с примерами из Unity
          </h1>
          <p className="text-lg md:text-xl text-[#4A3728] mb-10 max-w-2xl leading-relaxed">
            Освойте фундамент объектно-ориентированного программирования без скучной зубрежки.
            Мы разбираем классы, конструкторы и методы C#, подкрепляя каждую теорию наглядными
            примерами из Unity.
          </p>
          <Link
            href="/lessons"
            className="inline-flex items-center bg-[#3B4FD8] text-white px-6 py-3 rounded-md text-base font-medium hover:bg-[#2E3FB0] transition-colors"
          >
            Начать обучение
          </Link>
        </div>
      </section>

      {/* Преимущества — кремовые карточки с рамкой */}
      <section className="px-6 md:px-12 py-12 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-[#FFF7EE] border border-[#D8B993] rounded-xl p-6 space-y-3">
            <span className="font-heading text-2xl text-[#25344F]">01</span>
            <h3 className="text-lg font-semibold text-[#25344F]">Понятная теория</h3>
            <p className="text-[#6F4D38] leading-relaxed text-sm">
              Разбираем сложные концепции ООП простым языком, адаптированным для школьников и студентов.
            </p>
          </div>

          <div className="bg-[#FFF7EE] border border-[#D8B993] rounded-xl p-6 space-y-3">
            <span className="font-heading text-2xl text-[#25344F]">02</span>
            <h3 className="text-lg font-semibold text-[#25344F]">Практика в Unity</h3>
            <p className="text-[#6F4D38] leading-relaxed text-sm">
              Каждая тема подкрепляется видеоуроками, где мы пишем код и сразу видим результат в редакторе.
            </p>
          </div>

          <div className="bg-[#FFF7EE] border border-[#D8B993] rounded-xl p-6 space-y-3">
            <span className="font-heading text-2xl text-[#25344F]">03</span>
            <h3 className="text-lg font-semibold text-[#25344F]">Чистый код</h3>
            <p className="text-[#6F4D38] leading-relaxed text-sm">
              Учимся писать правильные классы и конструкторы, используя стандарты настоящих разработчиков.
            </p>
          </div>

        </div>
      </section>

      {/* Программа курса */}
      <section className="px-6 md:px-12 py-12 max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl mb-8 text-[#25344F]">Программа курса</h2>

        <div className="border-t border-[#D8B993]">
          {lessons.map((lesson) => (
            <article key={lesson.id} className="border-b border-[#D8B993] py-8 flex items-start justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-heading text-base text-[#677B91]">{String(lesson.id).padStart(2, '0')}</span>
                  {lesson.locked && <span className="text-xs px-2 py-0.5 bg-[#D8B993]/40 text-[#6F4D38] rounded">В разработке</span>}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-[#25344F]">{lesson.title}</h3>
                <p className="text-[#6F4D38]">{lesson.description}</p>
              </div>
              <div className="shrink-0 pt-1">
                {lesson.locked ? (
                  <span className="text-sm text-[#B0A08A]">—</span>
                ) : (
                  <Link href={`/lessons/${lesson.id}`} className="text-sm font-medium text-[#622024] hover:text-[#4A3728] transition-colors">
                    Открыть &rarr;
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center text-center">
          <p className="text-[#6F4D38] mb-6 max-w-md leading-relaxed">
            Это только начало. Курс постоянно пополняется новыми уроками — от основ до продвинутых тем по ООП и Unity.
          </p>
          <Link
            href="/lessons"
            className="inline-flex items-center bg-[#3B4FD8] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#2E3FB0] transition-colors shadow-lg shadow-[#3B4FD8]/20"
          >
            Смотреть все уроки &rarr;
          </Link>
        </div>
      </section>

      {/* Форма обратной связи — tan-карточка */}
      <section className="px-6 md:px-12 py-12 max-w-4xl mx-auto">
        <div className="bg-[#D8B993] rounded-2xl p-10 md:p-14">
          <h2 className="text-3xl md:text-4xl mb-3 text-center text-[#25344F]">Написать автору</h2>
          <p className="text-center text-[#4A3728] mb-10">Нашёл ошибку или есть идея для урока? Напиши.</p>

          <form
            action="/api/messages"
            method="POST"
            className="space-y-4 max-w-xl mx-auto"
          >
            <div>
              <label className="block text-sm font-medium text-[#4A3728] mb-1">Имя</label>
              <input
                type="text"
                name="name"
                required
                className="w-full px-4 py-2.5 border border-[#C9A87C] bg-[#FFEEE0] rounded-md text-sm text-[#25344F] placeholder-[#B0A08A] focus:outline-none focus:ring-2 focus:ring-[#3B4FD8]"
                placeholder="Как тебя зовут?"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#4A3728] mb-1">Email</label>
              <input
                type="email"
                name="email"
                required
                className="w-full px-4 py-2.5 border border-[#C9A87C] bg-[#FFEEE0] rounded-md text-sm text-[#25344F] placeholder-[#B0A08A] focus:outline-none focus:ring-2 focus:ring-[#3B4FD8]"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#4A3728] mb-1">Сообщение</label>
              <textarea
                name="message"
                required
                rows={4}
                className="w-full px-4 py-2.5 border border-[#C9A87C] bg-[#FFEEE0] rounded-md text-sm text-[#25344F] placeholder-[#B0A08A] focus:outline-none focus:ring-2 focus:ring-[#3B4FD8] resize-none"
                placeholder="Ошибка, идея или вопрос..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#3B4FD8] text-white px-6 py-3 rounded-md font-medium hover:bg-[#2E3FB0] transition-colors"
            >
              Отправить
            </button>
          </form>
        </div>
      </section>

      {/* Подвал — тёмно-синий */}
      <footer className="bg-[#25344F] mt-12">
        <div className="px-6 md:px-12 py-8 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm gap-4">
          <p className="text-[#677B91]">© 2026 CSharp.Learn. Учебный проект.</p>
          <a
            href="https://t.me/OblivionEmbrace1"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#D8B993] hover:text-white transition-colors"
          >
            Связаться в Telegram →
          </a>
        </div>
      </footer>
    </main>
  );
}