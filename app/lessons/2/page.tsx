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
  { id: 'theory', label: 'Что такое операции' },
  { id: 'basic', label: 'Плюс, минус, умножить, разделить' },
  { id: 'division-trap', label: 'Ловушка деления' },
  { id: 'remainder', label: 'Остаток от деления' },
  { id: 'plusplus', label: '++ и -- (быстрое +1 и -1)' },
  { id: 'priority', label: 'Порядок действий' },
  { id: 'practice', label: 'Практика в Unity' },
  { id: 'video', label: 'Видеоурок' },
];

const cheatSheet = [
  { op: '+', desc: 'сложить', example: 'int hp = 50 + 20;', note: 'можно и строки: "Hi" + "!"' },
  { op: '-', desc: 'вычесть', example: 'int hp = 100 - 25;' },
  { op: '*', desc: 'умножить', example: 'int dmg = 10 * 3;' },
  { op: '/', desc: 'разделить', example: 'int share = 100 / 4;', note: 'int / int = int (без дроби!)' },
  { op: '%', desc: 'остаток', example: 'int rem = 10 % 3; // 1', note: 'полезно для чётности' },
  { op: '++', desc: 'плюс один', example: 'lives++;', note: 'то же что lives = lives + 1' },
  { op: '--', desc: 'минус один', example: 'lives--;', note: 'то же что lives = lives - 1' },
];

export default function Lesson2Page() {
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
                    : l.id === 2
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
                <div className="text-sm font-mono text-[#677B91] mb-3">Урок 02</div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-[#25344F]">Арифметика в C#</h1>
                <p className="text-lg text-[#6F4D38] leading-relaxed">
                  Считаем урон, делим лут, ускоряем персонажа. Разбираем все математические операции
                  и одну главную ловушку, в которую попадают все новички.
                </p>
              </header>

              <section id="theory" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Что такое операции?</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  В прошлом уроке мы научились создавать переменные — коробки с данными.
                  Но просто хранить числа скучно. С ними нужно что-то <strong className="text-[#622024]">делать</strong>: складывать урон,
                  вычитать здоровье, умножать скорость на время.
                </p>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Вот это "делать" и называется <strong className="text-[#622024]">операцией</strong>. А числа, с которыми мы работаем — <strong className="text-[#622024]">операндами</strong>.
                </p>

                <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-5 mb-6">
                  <p className="text-[#4A3728] mb-2">Простой пример из жизни:</p>
                  <p className="text-[#4A3728] font-mono text-sm">
                    <span className="text-[#622024]">5</span> <span className="text-[#677B91]">+</span> <span className="text-[#622024]">3</span> <span className="text-[#677B91]">=</span> <span className="text-[#622024]">8</span>
                  </p>
                  <p className="text-[#4A3728] text-sm mt-2">
                    Здесь <strong>5</strong> и <strong>3</strong> — операнды (с чем работаем),
                    а <strong>+</strong> — операция (что делаем).
                  </p>
                </div>

                <p className="text-[#4A3728] leading-relaxed">
                  В C# операции бывают <strong className="text-[#622024]">бинарные</strong> (нужно два числа, как <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">a + b</code>)
                  и <strong className="text-[#622024]">унарные</strong> (нужно одно число, как <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">x++</code>).
                  Давай разберём все по порядку.
                </p>
              </section>

              <section id="basic" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Плюс, минус, умножить, разделить</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Это та самая школьная математика, только знаки чуть другие.
                  Умножение — звёздочка <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">*</code>,
                  деление — слэш <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">/</code>.
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`// Складываем урон от двух ударов
int hit1 = 25;
int hit2 = 30;
int totalDamage = hit1 + hit2;  // 55

// Вычитаем здоровье после удара
int health = 100;
health = health - totalDamage;  // 45

// Умножаем: критический удар x3
int critDamage = hit1 * 3;  // 75

// Делим лут на троих игроков
int loot = 100;
int perPlayer = loot / 3;  // 33`}</pre>
                </div>

                <p className="text-[#4A3728] leading-relaxed">
                  Видишь строчку <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">health = health - totalDamage</code>?
                  Это очень частый приём: мы берём старое значение переменной, что-то с ним делаем
                  и записываем результат обратно. Позже узнаем, как писать это короче.
                </p>
              </section>

              <section id="division-trap" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Главная ловушка: деление целых чисел</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Это ошибка №1 у всех, кто начинает учить C#. Смотри внимательно:
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`double result = 10 / 4;
Debug.Log(result);  // выведет 2, а не 2.5!`}</pre>
                </div>

                <p className="text-[#4A3728] leading-relaxed mb-4">
                  Почему так? Потому что <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">10</code> и <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">4</code> — это целые числа (int).
                  C# видит: "Ага, оба целые — значит и результат будет целый". Дробная часть просто отбрасывается.
                  И только потом результат (уже целая двойка) кладётся в переменную <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">double</code>.
                </p>

                <p className="text-[#4A3728] leading-relaxed mb-4">Как это исправить? Есть три способа:</p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`// Способ 1: добавить точку хотя бы к одному числу
double a = 10.0 / 4;    // 2.5 ✓

// Способ 2: использовать переменные типа double/float
double x = 10;
double y = 4;
double b = x / y;       // 2.5 ✓

// Способ 3: привести тип (пока просто запомни)
double c = (double)10 / 4;  // 2.5 ✓`}</pre>
                </div>

                <div className="bg-[#622024]/10 border border-[#622024]/30 rounded-lg p-4">
                  <p className="text-sm text-[#622024]">
                    <strong>Запомни правило:</strong> если хочешь получить дробный результат —
                    хотя бы одно из чисел в делении должно быть дробным (с точкой).
                    Иначе C# отбросит всё после запятой.
                  </p>
                </div>
              </section>

              <section id="remainder" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Остаток от деления (%)</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Знак <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">%</code> возвращает <strong className="text-[#622024]">остаток</strong> от деления.
                  В школе это называлось "деление с остатком".
                </p>

                <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-5 mb-6">
                  <p className="text-[#4A3728] mb-2">Пример: <code className="font-mono text-[#622024]">10 % 3</code></p>
                  <p className="text-[#4A3728] text-sm">
                    10 делим на 3. Тройка помещается в десятку <strong>3 раза</strong> (3×3=9).
                    Остаток: 10 - 9 = <strong>1</strong>.
                    Значит <code className="font-mono text-[#622024]">10 % 3 = 1</code>.
                  </p>
                </div>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`int a = 10 % 3;   // 1  (10 = 3*3 + 1)
int b = 15 % 5;   // 0  (делится нацело)
int c = 7 % 2;    // 1  (нечётное число)`}</pre>
                </div>

                <p className="text-[#4A3728] leading-relaxed mb-4">Где это полезно в играх?</p>
                <ul className="space-y-2 text-[#4A3728] leading-relaxed mb-6">
                  <li><strong className="text-[#622024]">Проверка чётности:</strong> если <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">number % 2 == 0</code> — число чётное.</li>
                  <li><strong className="text-[#622024]">Цикличность:</strong> чтобы сделать "карусель" из 4 предметов, используем <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">index % 4</code> — всегда будет число от 0 до 3.</li>
                  <li><strong className="text-[#622024]">Таймеры:</strong> "каждую 10-ю секунду" — проверяем <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">time % 10 == 0</code>.</li>
                </ul>
              </section>

              <section id="plusplus" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">++ и -- (быстрое +1 и -1)</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  В играх постоянно нужно прибавлять или отнимать единицу: +1 жизнь, -1 патрон, +1 уровень.
                  Писать каждый раз <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">lives = lives + 1</code> — долго.
                  Поэтому придумали короткий способ:
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`int lives = 3;

lives++;   // стало 4 (то же что lives = lives + 1)
lives--;   // стало 3 (то же что lives = lives - 1)`}</pre>
                </div>

                <p className="text-[#4A3728] leading-relaxed mb-4">
                  Есть два варианта записи: <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">x++</code> (знак после) и <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">++x</code> (знак до).
                  Если ты просто хочешь изменить переменную — разницы нет.
                  Но если результат сразу используется в другом месте — разница есть:
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`int x = 5;

int a = x++;  // a = 5, x = 6  (сначала отдали старое значение, потом увеличили)
int y = 5;
int b = ++y;  // b = 6, y = 6  (сначала увеличили, потом отдали)`}</pre>
                </div>

                <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-4">
                  <p className="text-sm text-[#4A3728]">
                    <strong className="text-[#622024]">Простое правило для запоминания:</strong>
                    если знак <strong>спереди</strong> (<code className="font-mono text-[#622024]">++x</code>) — сначала измени, потом используй.
                    Если знак <strong>сзади</strong> (<code className="font-mono text-[#622024]">x++</code>) — сначала используй, потом измени.
                  </p>
                </div>
              </section>

              <section id="priority" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Порядок действий</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Помнишь в школе: сначала умножение и деление, потом сложение и вычитание?
                  В C# работает то же самое правило.
                </p>

                <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-5 mb-6">
                  <p className="text-[#4A3728] mb-3 font-semibold">Приоритет от высшего к низшему:</p>
                  <ol className="space-y-1 text-[#4A3728] text-sm">
                    <li><strong>1.</strong> <code className="font-mono text-[#622024]">++</code> и <code className="font-mono text-[#622024]">--</code> (инкремент/декремент)</li>
                    <li><strong>2.</strong> <code className="font-mono text-[#622024]">*</code>, <code className="font-mono text-[#622024]">/</code>, <code className="font-mono text-[#622024]">%</code> (умножение, деление, остаток)</li>
                    <li><strong>3.</strong> <code className="font-mono text-[#622024]">+</code>, <code className="font-mono text-[#622024]">-</code> (сложение, вычитание)</li>
                  </ol>
                </div>

                <p className="text-[#4A3728] leading-relaxed mb-4">Разберём пример из игры — расчёт урона:</p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`int baseDamage = 10;
int critMultiplier = 3;
int armor = 5;

int finalDamage = baseDamage + baseDamage * critMultiplier - armor;
// Считаем по порядку:
// 1) baseDamage * critMultiplier = 30
// 2) baseDamage + 30 = 40
// 3) 40 - armor = 35
// Итог: finalDamage = 35`}</pre>
                </div>

                <p className="text-[#4A3728] leading-relaxed mb-4">
                  Если хочешь изменить порядок — используй скобки, как в обычной математике:
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`// Сначала складываем, потом умножаем
int total = (baseDamage + armor) * critMultiplier;  // (10+5)*3 = 45`}</pre>
                </div>

                <div className="bg-[#622024]/10 border border-[#622024]/30 rounded-lg p-4">
                  <p className="text-sm text-[#622024]">
                    <strong>Совет:</strong> если формула сложная — не жадничай со скобками.
                    Код <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded font-mono text-[#622024]">(a + b) * c</code> читается легче,
                    чем <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded font-mono text-[#622024]">a + b * c</code>, даже если результат одинаковый.
                  </p>
                </div>
              </section>

              <section id="practice" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Практика в Unity</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Сделаем простой калькулятор урона. Персонаж бьёт врага, учитываем крит и броню,
                  и выводим результат в консоль.
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`using UnityEngine;

public class DamageCalculator : MonoBehaviour
{
    public int baseDamage = 20;
    public int critMultiplier = 3;
    public int armor = 7;
    public bool isCrit = true;

    void Start()
    {
        int damage = baseDamage;

        // Если крит — умножаем урон
        if (isCrit)
        {
            damage *= critMultiplier;  // короткая запись: damage = damage * critMultiplier
        }

        // Вычитаем броню
        damage -= armor;

        // Урон не может быть меньше нуля
        if (damage < 0)
        {
            damage = 0;
        }

        Debug.Log($"Базовый урон: {baseDamage}");
        Debug.Log($"Крит: {isCrit}");
        Debug.Log($"Броня: {armor}");
        Debug.Log($"Итоговый урон: {damage}");
    }
}`}</pre>
                </div>

                <ol className="space-y-3 text-[#4A3728] leading-relaxed">
                  <li><strong>1.</strong> Создай скрипт <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">DamageCalculator</code> и повесь на любой объект.</li>
                  <li><strong>2.</strong> В Inspector поменяй значения: поставь <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">baseDamage = 50</code>, <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">armor = 100</code>.</li>
                  <li><strong>3.</strong> Нажми Play и открой консоль — посмотри, как считается урон.</li>
                  <li><strong>4.</strong> Попробуй выключить <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">isCrit</code> — урон станет меньше.</li>
                  <li><strong>5.</strong> Поменяй <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">baseDamage</code> на дробное (например 20.5) — увидишь ошибку компиляции. Почему? Потому что тип <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">int</code> не принимает дроби. Вспомни урок 1!</li>
                </ol>
              </section>

              <section id="video" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Видеоурок</h2>
                <div className="aspect-video rounded-lg overflow-hidden border border-[#D8B993] bg-[#25344F] flex items-center justify-center text-[#677B91]">
                  <p>Видео будет добавлено после записи</p>
                </div>
              </section>

              <nav className="flex justify-between pt-8 border-t border-[#D8B993]">
                <Link href="/lessons/1" className="text-sm font-medium text-[#6F4D38] hover:text-[#25344F] transition-colors">
                  &larr; Предыдущий: Типы данных
                </Link>
                <Link href="/lessons/3" className="text-sm font-medium text-[#622024] hover:text-[#6F4D38] transition-colors">
                  Следующий: Операторы &rarr;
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