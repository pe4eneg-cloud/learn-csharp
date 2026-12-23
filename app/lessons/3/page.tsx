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
  { id: 'theory', label: 'Что такое условные выражения' },
  { id: 'comparison', label: 'Операции сравнения' },
  { id: 'logical', label: 'Логические операторы' },
  { id: 'lazy', label: 'Разница между | и ||' },
  { id: 'practice', label: 'Практика в Unity' },
  { id: 'video', label: 'Видеоурок' },
];

const cheatSheet = [
  { op: '==', desc: 'равно', example: 'if (health == 0)', note: 'не путать с = (присваивание!)' },
  { op: '!=', desc: 'не равно', example: 'if (name != "Admin")' },
  { op: '< >', desc: 'меньше / больше', example: 'if (age < 18)' },
  { op: '<= >=', desc: 'меньше или равно / больше', example: 'if (score >= 100)' },
  { op: '&&', desc: 'И (оба true)', example: 'if (alive && hasAmmo)', note: 'ленивый — остановится на первом false' },
  { op: '||', desc: 'ИЛИ (хотя бы один)', example: 'if (key || code)', note: 'ленивый — остановится на первом true' },
  { op: '!', desc: 'НЕ (отрицание)', example: 'if (!isDead)', note: 'переворачивает true/false' },
];

export default function Lesson3Page() {
  return (
    <main className="min-h-screen bg-[#FFEEE0] text-[#4A3728] antialiased">
      <div className="flex">
        {/* Левый сайдбар — Space Cadet */}
        <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-[#25344F] border-r border-[#677B91]/30 px-6 py-8 sticky top-0 h-screen overflow-y-auto">
          <Link href="/" className="text-lg font-semibold tracking-tight mb-6 text-white">
            CSharp<span className="text-[#677B91]">.Learn</span>
          </Link>

          <div className="text-xs uppercase tracking-wider text-[#677B91] mb-3">Уроки</div>
          <nav className="flex flex-col gap-1 mb-8">
            {lessons.map((l) => (
              <Link
                key={l.id}
                href={l.locked ? '#' : `/lessons/${l.id}`}
                className={`text-sm px-3 py-2 rounded-md transition-colors ${
                  l.locked
                    ? 'text-[#677B91]/40 cursor-not-allowed'
                    : l.id === 3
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
                <div className="text-sm font-mono text-[#677B91] mb-3">Урок 03</div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-[#25344F]">Условные выражения</h1>
                <p className="text-lg text-[#6F4D38] leading-relaxed">
                  Учим программу задавать вопросы: "здоровье равно нулю?", "есть ли патроны?", "жив ли враг?".
                  Разбираем операции сравнения и логические операторы.
                </p>
              </header>

              <section id="theory" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Что такое условные выражения?</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  В прошлом уроке мы считали: складывали урон, делили лут. Результатом всегда было число.
                </p>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Сегодня другой тип операций — те, которые возвращают не число, а <strong className="text-[#622024]">ответ "да" или "нет"</strong>.
                  То есть <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">true</code> или <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">false</code>.
                </p>

                <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-5 mb-6">
                  <p className="text-[#4A3728] mb-3">Примеры из жизни:</p>
                  <ul className="space-y-2 text-[#4A3728] text-sm">
                    <li>• "5 больше 3?" → <strong className="text-[#622024]">true</strong> (да, больше)</li>
                    <li>• "10 равно 7?" → <strong className="text-[#622024]">false</strong> (нет, не равно)</li>
                    <li>• "здоровье меньше нуля?" → <strong className="text-[#622024]">false</strong> (если health = 50)</li>
                  </ul>
                </div>

                <p className="text-[#4A3728] leading-relaxed">
                  Такие выражения называются <strong className="text-[#622024]">условными</strong>. Они бывают двух видов:
                  <strong className="text-[#622024]"> операции сравнения</strong> (сравниваем два значения) и
                  <strong className="text-[#622024]"> логические операторы</strong> (объединяем несколько условий).
                </p>
              </section>

              <section id="comparison" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Операции сравнения</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Их шесть. Все они работают одинаково: берут два значения, сравнивают и возвращают true или false.
                </p>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-[#25344F]">
                      <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">==</code> — равно
                    </h3>
                    <p className="text-[#4A3728] leading-relaxed mb-3">
                      Проверяет, равны ли два значения. <strong className="text-[#622024]">Важно:</strong> не путай с одним знаком <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">=</code> — это присваивание (положить значение в переменную).
                    </p>
                    <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-5 overflow-x-auto border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`int a = 10;
int b = 4;

bool c = (a == b);   // false  (10 не равно 4)
bool d = (a == 10);  // true   (10 равно 10)`}</pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-[#25344F]">
                      <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">!=</code> — не равно
                    </h3>
                    <p className="text-[#4A3728] leading-relaxed mb-3">
                      Работает наоборот: возвращает true, если значения <strong className="text-[#622024]">разные</strong>.
                    </p>
                    <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-5 overflow-x-auto border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`int a = 10;
int b = 4;

bool c = (a != b);   // true   (10 не равно 4)
bool d = (a != 10);  // false  (10 равно 10, значит "не равно" — ложь)`}</pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-[#25344F]">
                      <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">&lt; &gt;</code> — меньше / больше
                    </h3>
                    <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-5 overflow-x-auto border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`int a = 10;
int b = 4;

bool c = (a < b);    // false  (10 не меньше 4)
bool d = (a > b);    // true   (10 больше 4)`}</pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-[#25344F]">
                      <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">&lt;= &gt;=</code> — меньше или равно / больше или равно
                    </h3>
                    <p className="text-[#4A3728] leading-relaxed mb-3">
                      Полезно, когда нужно включить пограничное значение. Например, "проходной балл — 60 или выше".
                    </p>
                    <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-5 overflow-x-auto border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`int score = 60;

bool passed = (score >= 60);   // true  (60 >= 60 — да)
bool failed = (score < 60);    // false (60 не меньше 60)`}</pre>
                    </div>
                  </div>
                </div>

                <div className="bg-[#622024]/10 border border-[#622024]/30 rounded-lg p-4 mt-8">
                  <p className="text-sm text-[#622024]">
                    <strong>⚠ Самая частая ошибка новичков:</strong> написать <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded font-mono">=</code> вместо <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded font-mono">==</code>.
                    <br /><br />
                    <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded font-mono">if (health = 0)</code> — это <strong>ошибка</strong>. Ты кладёшь 0 в health, а не проверяешь.
                    <br />
                    <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded font-mono">if (health == 0)</code> — это <strong>правильно</strong>. Ты спрашиваешь "health равен нулю?".
                  </p>
                </div>
              </section>

              <section id="logical" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Логические операторы</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Операции сравнения отвечают на один вопрос. А если нужно проверить сразу несколько?
                  Например: "игрок жив И у него есть патроны". Для этого есть логические операторы.
                </p>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-[#25344F]">
                      <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">&amp;&amp;</code> — И
                    </h3>
                    <p className="text-[#4A3728] leading-relaxed mb-3">
                      Возвращает true, только если <strong className="text-[#622024]">оба</strong> условия true. Хотя бы одно false — результат false.
                    </p>
                    <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-5 overflow-x-auto border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`bool isAlive = true;
int ammo = 15;

// Можем стрелять? Нужно быть живым И иметь патроны
bool canShoot = isAlive && (ammo > 0);  // true

ammo = 0;
canShoot = isAlive && (ammo > 0);  // false (патронов нет)`}</pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-[#25344F]">
                      <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">||</code> — ИЛИ
                    </h3>
                    <p className="text-[#4A3728] leading-relaxed mb-3">
                      Возвращает true, если <strong className="text-[#622024]">хотя бы одно</strong> условие true. Оба false — только тогда false.
                    </p>
                    <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-5 overflow-x-auto border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`bool hasKeyCard = false;
bool knowsPassword = true;

// Дверь откроется, если есть ключ-карта ИЛИ знаем пароль
bool canOpen = hasKeyCard || knowsPassword;  // true`}</pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-[#25344F]">
                      <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">!</code> — НЕ (отрицание)
                    </h3>
                    <p className="text-[#4A3728] leading-relaxed mb-3">
                      Переворачивает значение: true становится false, false становится true. Ставится перед переменной.
                    </p>
                    <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-5 overflow-x-auto border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`bool isDead = false;

// "Если НЕ мёртв" — то есть если жив
if (!isDead)
{
    Debug.Log("Игрок жив, продолжаем игру.");
}`}</pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-[#25344F]">
                      <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">^</code> — исключающее ИЛИ
                    </h3>
                    <p className="text-[#4A3728] leading-relaxed mb-3">
                      Возвращает true, если <strong className="text-[#622024]">только одно</strong> из условий true (но не оба сразу). В играх используется редко, но знать полезно.
                    </p>
                    <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-5 overflow-x-auto border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`bool a = true;
bool b = false;

bool c = a ^ b;   // true  (одно true, другое false)
bool d = a ^ true; // false (оба true — исключающее ИЛИ не срабатывает)`}</pre>
                    </div>
                  </div>
                </div>
              </section>

              <section id="lazy" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Разница между | и || (а также & и &&)</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Ты мог заметить: есть одинарные знаки (<code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">|</code> и <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">&amp;</code>) и двойные (<code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">||</code> и <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">&amp;&amp;</code>).
                  Они похожи, но работают по-разному.
                </p>

                <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-5 mb-6">
                  <p className="text-[#4A3728] mb-3 font-semibold">Двойные знаки (<code className="font-mono text-[#622024]">||</code> и <code className="font-mono text-[#622024]">&amp;&amp;</code>) — "ленивые":</p>
                  <p className="text-[#4A3728] text-sm leading-relaxed">
                    Они проверяют условия по порядку и <strong className="text-[#622024]">останавливаются</strong>, как только результат становится понятен.
                  </p>
                </div>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-5 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`// Пример с || (ИЛИ)
bool result = (5 > 6) || (4 < 6);
// Шаг 1: 5 > 6 → false. Результата ещё нет, идём дальше.
// Шаг 2: 4 < 6 → true. Нашли true! Дальше проверять не нужно.
// Итог: true`}</pre>
                </div>

                <p className="text-[#4A3728] leading-relaxed mb-4">
                  Почему это важно? Представь, что второе условие — это вызов тяжёлой функции, которая грузит файл с диска.
                  С <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">||</code> она даже не запустится, если первое условие уже true.
                  С одинарным <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">|</code> — запустится всегда, даже если результат уже ясен.
                </p>

                <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-5 mb-6">
                  <p className="text-[#4A3728] mb-3 font-semibold">Одинарные знаки (<code className="font-mono text-[#622024]">|</code> и <code className="font-mono text-[#622024]">&amp;</code>) — проверяют всё:</p>
                  <p className="text-[#4A3728] text-sm leading-relaxed">
                    Они всегда вычисляют оба условия, даже если результат уже понятен. Используются редко — в основном для побитовых операций над числами.
                  </p>
                </div>

                <div className="bg-[#622024]/10 border border-[#622024]/30 rounded-lg p-4">
                  <p className="text-sm text-[#622024]">
                    <strong>Правило:</strong> в 99% случаев используй двойные знаки — <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded font-mono">&&</code> и <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded font-mono">||</code>.
                    Они быстрее и безопаснее. Одинарные оставь для специальных задач.
                  </p>
                </div>
              </section>

              <section id="practice" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Практика в Unity</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Сделаем систему проверки: может ли игрок открыть дверь? Нужно иметь ключ-карту ИЛИ знать пароль,
                  и при этом быть живым.
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`using UnityEngine;

public class DoorChecker : MonoBehaviour
{
    public bool isAlive = true;
    public bool hasKeyCard = false;
    public bool knowsPassword = true;
    public int securityLevel = 2;  // 1 = низкий, 2 = средний, 3 = высокий

    void Start()
    {
        // Условие 1: игрок должен быть жив
        if (!isAlive)
        {
            Debug.Log("Игрок мёртв. Доступ запрещён.");
            return;
        }

        // Условие 2: нужен ключ-карта ИЛИ пароль
        bool hasAccess = hasKeyCard || knowsPassword;

        // Условие 3: уровень безопасности не слишком высокий
        bool levelOk = (securityLevel <= 2);

        // Финальная проверка
        if (hasAccess && levelOk)
        {
            Debug.Log("Дверь открыта! Добро пожаловать.");
        }
        else
        {
            Debug.Log("Доступ запрещён. Проверь условия.");
        }
    }
}`}</pre>
                </div>

                <ol className="space-y-3 text-[#4A3728] leading-relaxed">
                  <li><strong>1.</strong> Создай скрипт <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">DoorChecker</code> и повесь на объект.</li>
                  <li><strong>2.</strong> В Inspector поиграй с настройками: выключи <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">isAlive</code> — доступ сразу запретится.</li>
                  <li><strong>3.</strong> Включи <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">hasKeyCard</code> и выключи <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">knowsPassword</code> — доступ всё равно будет (сработает ИЛИ).</li>
                  <li><strong>4.</strong> Поставь <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">securityLevel = 3</code> — доступ запретится, даже если есть ключ.</li>
                  <li><strong>5.</strong> Попробуй заменить <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">||</code> на <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">|</code> в коде. Результат не изменится, но теперь ты знаешь, что под капотом работает по-другому.</li>
                </ol>
              </section>

              <section id="video" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Видеоурок</h2>
                <div className="aspect-video rounded-lg overflow-hidden border border-[#D8B993] bg-[#25344F] flex items-center justify-center text-[#677B91]">
                  <p>Видео будет добавлено после записи</p>
                </div>
              </section>

              <nav className="flex justify-between pt-8 border-t border-[#D8B993]">
                <Link href="/lessons/2" className="text-sm font-medium text-[#6F4D38] hover:text-[#25344F] transition-colors">
                  &larr; Предыдущий: Арифметика
                </Link>
                <Link href="/lessons/4" className="text-sm font-medium text-[#622024] hover:text-[#6F4D38] transition-colors">
                  Следующий: Циклы &rarr;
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
                      <li key={item.op} className="text-sm">
                        <div className="flex items-baseline gap-2">
                          <code className="font-mono text-[#622024] font-semibold">{item.op}</code>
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