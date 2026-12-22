import Link from 'next/link';
import MobileMenu from '@/components/MobileMenu';

const lessons = [
  { id: 1, title: 'Типы данных в C#', description: 'Разбираем int, float, string, bool и другие типы на примерах из Unity.' },
  { id: 2, title: 'Арифметика в C#', description: 'Операции +, -, *, /, %, инкремент, декремент и приоритет вычислений.' },
  { id: 3, title: 'Условные выражения', description: 'Операции сравнения (==, <, >) и логические операторы (&&, ||, !).' },
  { id: 4, title: 'Циклы', description: 'for, foreach, while, do...while, break и continue.' },
  { id: 5, title: 'Методы', description: 'Создаём свои методы, параметры, возвращаемые значения.' },
  { id: 6, title: 'Массивы и списки', description: 'Скоро будет доступно.', locked: true },
];

const toc = [
  { id: 'theory', label: 'Теория' },
  { id: 'big-four', label: 'Большая четверка' },
  { id: 'other-types', label: 'Остальные типы' },
  { id: 'practice', label: 'Практика в Unity' },
  { id: 'video', label: 'Видеоурок' },
];

const cheatSheet = [
  { type: 'int', desc: 'целые числа', example: 'int hp = 100;' },
  { type: 'float', desc: 'дробные числа', example: 'float speed = 5.5f;', note: 'в конце обязательно f' },
  { type: 'string', desc: 'текст', example: 'string name = "Hero";', note: 'в двойных кавычках' },
  { type: 'bool', desc: 'true / false', example: 'bool alive = true;' },
  { type: 'char', desc: 'один символ', example: "char c = 'A';", note: 'в одинарных кавычках' },
];

export default function Lesson1Page() {
  return (
    <main className="min-h-screen bg-[#FFEEE0] text-[#4A3728] antialiased">
      <div className="flex">
        {/* Левый сайдбар — прижат к краю */}
        <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-[#25344F] border-r border-[#677B91]/30 px-6 py-8 sticky top-0 h-screen overflow-y-auto">
          <Link href="/" className="text-lg font-semibold tracking-tight mb-6 text-white">
            CSharp<span className="text-[#677B91]">.Learn</span>
          </Link>

          <div className="text-xs uppercase tracking-wider text-[#677B91] mb-3">Разделы</div>
          <nav className="flex flex-col gap-1 mb-8">
            {lessons.map((l) => (
              <Link
                key={l.id}
                href={l.locked ? '#' : `/lessons/${l.id}`}
                className={`text-sm px-3 py-2 rounded-md transition-colors ${
                  l.locked
                    ? 'text-[#677B91]/40 cursor-not-allowed'
                    : l.id === 1
                    ? 'bg-[#677B91] text-white font-medium'
                    : 'text-[#D8B993]/80 hover:bg-[#25344F] hover:text-white'
                }`}
              >
                {String(l.id).padStart(2, '0')}. {l.title}
              </Link>
            ))}
          </nav>

          <div className="text-xs uppercase tracking-wider text-[#677B91] mb-3">Содержание</div>
          <nav className="flex flex-col gap-1 mb-8">
            {toc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm px-3 py-2 rounded-md text-[#D8B993]/80 hover:bg-[#25344F] hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <Link href="/lessons" className="mt-auto text-sm text-[#677B91] hover:text-white transition-colors">
            &larr; К списку уроков
          </Link>
        </aside>

        {/* Мобильные бургеры */}
        <MobileMenu toc={toc} cheatSheet={cheatSheet} />

        {/* Центрированная область: текст + памятка рядом */}
        <div className="flex-1 min-w-0 flex justify-center">
          <div className="flex gap-10 w-full max-w-6xl px-6 md:px-10 py-16">

            {/* Основной контент */}
            <article className="flex-1 min-w-0 max-w-3xl">
              <header className="mb-12">
                <div className="text-sm font-mono text-[#677B91] mb-3">Урок 01</div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-[#25344F]">Типы данных в C#</h1>
                <p className="text-lg text-[#6F4D38] leading-relaxed">
                  Разбираем, какие бывают типы данных, зачем они нужны и как их применять на практике в Unity.
                </p>
              </header>

              <section id="theory" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Теория</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Представь, что переменная — это коробка для хранения данных. <strong className="text-[#622024]">Тип данных</strong> — это маркировка на этой коробке.
                  Она строго определяет, что внутрь можно положить, а что нет. В C# нельзя случайно записать текст в коробку для чисел —
                  компилятор просто не даст запустить программу. Это называется строгой типизацией.
                </p>
              </section>

              <section id="big-four" className="mb-12 scroll-mt-8">
                <h3 className="text-xl font-semibold mb-4 text-[#25344F]">Большая четверка</h3>
                <p className="text-[#4A3728] leading-relaxed mb-4">Именно с этими типами ты будешь работать в Unity чаще всего:</p>
                <ul className="space-y-3 text-[#4A3728] leading-relaxed">
                  <li>
                    <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">int</code> — целые числа. Идеально для здоровья, патронов, очков.
                    Пример: <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">int health = 100;</code>
                  </li>
                  <li>
                    <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">float</code> — дробные числа. Для координат и скорости.
                    <strong className="text-[#622024]"> Важно:</strong> в конце всегда ставь букву <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">f</code>.
                    Пример: <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">float speed = 5.5f;</code>
                  </li>
                  <li>
                    <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">string</code> — текст. Всегда в двойных кавычках.
                    Пример: <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">string name = "Hero";</code>
                  </li>
                  <li>
                    <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">bool</code> — логический тип. Только true или false.
                    Пример: <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">bool isAlive = true;</code>
                  </li>
                </ul>
              </section>

              <section id="other-types" className="mb-12 scroll-mt-8">
                <h3 className="text-xl font-semibold mb-4 text-[#25344F]">Остальные типы</h3>
                <p className="text-[#4A3728] leading-relaxed mb-4">Если int не подходит, есть его "братья":</p>
                <ul className="space-y-2 text-[#4A3728] leading-relaxed">
                  <li><code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">byte</code> (0–255) и <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">sbyte</code> (-128–127) — 1 байт.</li>
                  <li><code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">short</code> и <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">ushort</code> — 2 байта.</li>
                  <li><code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">long</code> и <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">ulong</code> — 8 байт, для гигантских чисел.</li>
                  <li><code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">double</code> — более точный, чем float (8 байт).</li>
                  <li><code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">decimal</code> — самый точный (16 байт), используется в финансах.</li>
                  <li><code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">char</code> — один символ в одинарных кавычках: <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">char c = 'A';</code></li>
                  <li><code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">object</code> — универсальный тип, может хранить что угодно.</li>
                </ul>
              </section>

              <section id="practice" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Практика в Unity</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Создадим скрипт с характеристиками персонажа и посмотрим, как переменные разных типов ведут себя в редакторе.
                </p>
                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`using UnityEngine;

public class PlayerStats : MonoBehaviour
{
    public int health = 100;
    public float speed = 5.5f;
    public string playerName = "Новичок";
    public bool isInvincible = false;

    void Start()
    {
        Debug.Log($"Имя: {playerName}");
        Debug.Log($"Здоровье: {health}");
        Debug.Log($"Скорость: {speed}");
        Debug.Log($"Бессмертие: {isInvincible}");
    }
}`}</pre>
                </div>
                <ol className="space-y-3 text-[#4A3728] leading-relaxed">
                  <li><strong>1.</strong> Создай в Unity новый C# скрипт <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">PlayerStats</code>.</li>
                  <li><strong>2.</strong> Вставь код выше и сохрани.</li>
                  <li><strong>3.</strong> Создай на сцене объект (3D Object → Cube) и перетащи скрипт на него.</li>
                  <li><strong>4.</strong> Открой Inspector — увидишь все четыре переменные. Меняй их прямо там.</li>
                  <li><strong>5.</strong> Нажми Play и посмотри консоль внизу — там появятся сообщения из Debug.Log.</li>
                </ol>
              </section>

              <section id="video" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Видеоурок</h2>
                <div className="aspect-video rounded-lg overflow-hidden border border-[#D8B993] bg-[#25344F]">
                  <iframe
                    src="https://www.youtube.com/embed/Tt_NUU0ZpQA"
                    title="Урок 1. Типы данных в C#"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              </section>

              <nav className="flex justify-between pt-8 border-t border-[#D8B993]">
                <Link href="/lessons" className="text-sm font-medium text-[#6F4D38] hover:text-[#25344F] transition-colors">
                  &larr; К списку уроков
                </Link>
                <Link href="/lessons/2" className="text-sm font-medium text-[#622024] hover:text-[#6F4D38] transition-colors">
                  Следующий урок: Арифметика &rarr;
                </Link>
              </nav>
            </article>

            {/* Памятка — прилегает прямо к тексту */}
            <aside className="hidden xl:block w-72 shrink-0">
              <div className="sticky top-8">
                <div className="text-xs uppercase tracking-wider text-[#677B91] mb-3">Памятка</div>
                <div className="bg-[#D8B993]/30 rounded-lg p-4 border border-[#D8B993]">
                  <ul className="space-y-3">
                    {cheatSheet.map((item) => (
                      <li key={item.type} className="text-sm">
                        <div className="flex items-baseline gap-2">
                          <code className="font-mono text-[#622024] font-semibold">{item.type}</code>
                          <span className="text-[#6F4D38] text-xs">{item.desc}</span>
                        </div>
                        <code className="block font-mono text-xs text-[#25344F] mt-1 bg-[#FFEEE0] px-2 py-1 rounded border border-[#D8B993]">
                          {item.example}
                        </code>
                        {item.note && (
                          <div className="text-xs text-[#622024] mt-1 flex items-center gap-1">
                            <span>⚠</span> {item.note}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>

          </div>
        </div>
      </div>
    </main>
  );
}