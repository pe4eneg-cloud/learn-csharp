import Link from 'next/link';

const lessons = [
  { id: 1, title: 'Типы данных в C#', description: 'Разбираем int, float, string, bool и другие типы на примерах из Unity.' },
  { id: 2, title: 'Арифметика в C#', description: 'Операции +, -, *, /, %, инкремент, декремент и приоритет вычислений.' },
  { id: 3, title: 'Условные выражения', description: 'Операции сравнения (==, <, >) и логические операторы (&&, ||, !).' },
  { id: 4, title: 'Циклы', description: 'for, foreach, while, do...while, break и continue.' },
  { id: 5, title: 'Методы', description: 'Создаём свои методы, параметры, возвращаемые значения.' },
  { id: 6, title: 'Массивы и списки', description: 'Скоро будет доступно.', locked: true },
];

export default function LessonsPage() {
  return (
    <main className="min-h-screen bg-[#FFEEE0] text-[#4A3728] antialiased">
      <div className="flex">
        {/* Левый сайдбар — Space Cadet */}
        <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-[#25344F] border-r border-[#677B91]/30 px-6 py-8 sticky top-0 h-screen overflow-y-auto">
          <Link href="/" className="text-lg font-semibold tracking-tight mb-6 text-white">
            CSharp<span className="text-[#677B91]">.Learn</span>
          </Link>

          <div className="text-xs uppercase tracking-wider text-[#677B91] mb-3">Разделы</div>
          <nav className="flex flex-col gap-1 mb-8">
            <Link href="/lessons" className="text-sm px-3 py-2 rounded-md bg-[#677B91] text-white font-medium">
               Основы C#
            </Link>
            <Link href="/unity" className="text-sm px-3 py-2 rounded-md text-[#D8B993]/80 hover:bg-[#25344F] hover:text-white transition-colors">
               Введение в Unity
            </Link>
          </nav>
            <Link href="/inventory" className="text-sm px-3 py-2 rounded-md text-[#D8B993]/80 hover:bg-[#25344F] hover:text-white transition-colors">
               Инвентарь Unity
          </Link>
          <Link
            href="/"
            className="mt-auto bg-[#622024] text-white px-5 py-2.5 rounded-md text-sm font-medium hover:bg-[#4A181C] transition-colors text-center"
          >
            &larr; На главную
          </Link>
        </aside>

        <div className="flex-1 min-w-0">
          {/* Мобильный навбар */}
          <nav className="flex items-center justify-between px-8 py-6 border-b border-[#D8B993] bg-[#25344F] lg:hidden">
            <Link href="/" className="text-lg font-semibold tracking-tight text-white">
              CSharp<span className="text-[#677B91]">.Learn</span>
            </Link>
            <Link href="/" className="text-sm text-[#D8B993] hover:text-white">
              &larr; Главная
            </Link>
          </nav>

          <section className="px-8 py-16 max-w-3xl">
            <div className="text-sm font-mono text-[#677B91] mb-3">Раздел 1</div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-[#25344F]">Основы C#</h1>
            <p className="text-lg text-[#6F4D38]">
              Фундамент программирования на C# с примерами из Unity. От переменных до методов.
            </p>
          </section>

          <section className="px-8 pb-24 max-w-3xl">
            <div className="border-t border-[#D8B993]">
              {lessons.map((lesson) => (
                <article key={lesson.id} className="border-b border-[#D8B993] py-8 flex items-start justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-heading text-base text-[#677B91]">{String(lesson.id).padStart(2, '0')}</span>
                      {lesson.locked && <span className="text-xs px-2 py-0.5 bg-[#D8B993]/40 text-[#6F4D38] rounded">В разработке</span>}
                    </div>
                    <h2 className="text-xl font-semibold mb-2 text-[#25344F]">{lesson.title}</h2>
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
          </section>
        </div>
      </div>
    </main>
  );
}