'use client';

import Link from 'next/link';
import { useState } from 'react';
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
  { id: 'theory', label: 'Зачем нужны циклы' },
  { id: 'for', label: 'Цикл for' },
  { id: 'foreach', label: 'Цикл foreach' },
  { id: 'while', label: 'Циклы while и do...while' },
  { id: 'break-continue', label: 'break и continue' },
  { id: 'simulator', label: 'Попробуй сам' },
  { id: 'practice', label: 'Практика в Unity' },
  { id: 'quiz', label: 'Мини-тест' },
  { id: 'video', label: 'Видеоурок' },
];

const cheatSheet = [
  { op: 'for', desc: 'цикл со счётчиком', example: 'for (int i = 0; i < 10; i++)', note: 'когда знаешь сколько раз' },
  { op: 'foreach', desc: 'перебор коллекции', example: 'foreach (var item in list)', note: 'для массивов и списков' },
  { op: 'while', desc: 'пока условие true', example: 'while (health > 0)', note: 'проверка ДО выполнения' },
  { op: 'do...while', desc: 'сделай, потом проверь', example: 'do { ... } while (x > 0)', note: 'выполнится хотя бы 1 раз' },
  { op: 'break', desc: 'выйти из цикла', example: 'if (x == 5) break;', note: 'цикл останавливается' },
  { op: 'continue', desc: 'пропустить итерацию', example: 'if (x == 5) continue;', note: 'переход к следующей' },
];

export default function Lesson4Page() {
  const [start, setStart] = useState(1);
  const [end, setEnd] = useState(5);
  const [step, setStep] = useState(1);
  const [output, setOutput] = useState<string[]>([]);

  const runSimulation = () => {
    if (step === 0) {
      setOutput(['⚠ Шаг не может быть равен 0! Цикл будет бесконечным.']);
      return;
    }
    if (step < 0 && start < end) {
      setOutput(['⚠ Отрицательный шаг с start < end — цикл не выполнится.']);
      return;
    }

    const result: string[] = [];
    let safetyCounter = 0;
    const maxIterations = 1000;

    for (let i = start; i < end; i += step) {
      result.push(`i = ${i}`);
      safetyCounter++;
      if (safetyCounter > maxIterations) {
        result.push('⚠ Превышено 1000 итераций — остановлено');
        break;
      }
    }

    if (result.length === 0) {
      result.push('Цикл не выполнился ни разу (условие сразу false)');
    }
    setOutput(result);
  };

  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [quizResults, setQuizResults] = useState<Record<number, boolean>>({});

  const quiz = [
    {
      q: 'Сколько раз выполнится цикл: for (int i = 0; i < 3; i++)?',
      options: ['4 раза', '3 раза', 'Бесконечно', '2 раза'],
      correct: '3 раза',
    },
    {
      q: 'Какой цикл выполнится хотя бы один раз, даже если условие false?',
      options: ['while', 'do...while', 'for', 'foreach'],
      correct: 'do...while',
    },
    {
      q: 'Что делает оператор break?',
      options: ['Пропускает текущую итерацию', 'Ничего', 'Перезапускает цикл', 'Выходит из цикла полностью'],
      correct: 'Выходит из цикла полностью',
    },
    {
      q: 'Какой цикл лучше использовать для перебора массива?',
      options: ['while', 'do...while', 'for', 'foreach'],
      correct: 'foreach',
    },
  ];

  const checkAnswer = (qIndex: number, answer: string) => {
    const isCorrect = answer === quiz[qIndex].correct;
    setQuizAnswers({ ...quizAnswers, [qIndex]: answer });
    setQuizResults({ ...quizResults, [qIndex]: isCorrect });
  };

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
                    : l.id === 4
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
                <div className="text-sm font-mono text-[#677B91] mb-3">Урок 04</div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-[#25344F]">Циклы в C#</h1>
                <p className="text-lg text-[#6F4D38] leading-relaxed">
                  Учим программу повторять действия. Разбираем for, foreach, while, do...while,
                  а также break и continue. В конце — интерактивный симулятор и мини-тест.
                </p>
              </header>

              <section id="theory" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Зачем нужны циклы?</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Представь, что тебе нужно заспавнить 100 врагов. Писать 100 строк кода? Нет.
                  Цикл сделает это за тебя — выполнит одно и то же действие нужное количество раз.
                </p>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  В C# есть четыре типа циклов. Каждый подходит для своей задачи:
                </p>
                <ul className="space-y-3 text-[#4A3728] leading-relaxed">
                  <li>
                    <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">for</code> — когда знаешь, <strong className="text-[#622024]">сколько раз</strong> повторить. Например, "заспавнить 10 врагов".
                  </li>
                  <li>
                    <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">foreach</code> — когда нужно <strong className="text-[#622024]">перебрать коллекцию</strong>. Например, "пройтись по всем предметам в инвентаре".
                  </li>
                  <li>
                    <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">while</code> — когда повторяем, <strong className="text-[#622024]">пока условие true</strong>. Например, "пока здоровье больше нуля — атакуй".
                  </li>
                  <li>
                    <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">do...while</code> — как while, но <strong className="text-[#622024]">сначала делает, потом проверяет</strong>. Выполнится хотя бы один раз.
                  </li>
                </ul>
              </section>

              <section id="for" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Цикл for</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Самый популярный цикл. Состоит из трёх частей:
                </p>

                <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-5 mb-6">
                  <p className="text-[#4A3728] font-mono text-sm mb-3">
                    for (<span className="text-[#622024] font-semibold">инициализация</span>; <span className="text-[#25344F] font-semibold">условие</span>; <span className="text-[#677B91] font-semibold">шаг</span>)
                  </p>
                  <ul className="space-y-1 text-[#4A3728] text-sm">
                    <li>• <strong className="text-[#622024]">Инициализация</strong> — создаём счётчик (выполняется 1 раз)</li>
                    <li>• <strong className="text-[#622024]">Условие</strong> — пока true, цикл работает</li>
                    <li>• <strong className="text-[#622024]">Шаг</strong> — что делать после каждой итерации (обычно i++)</li>
                  </ul>
                </div>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`// Заспавнить 5 врагов
for (int i = 1; i <= 5; i++)
{
    Debug.Log($"Враг #{i} появился!");
}

// Выведет:
// Враг #1 появился!
// Враг #2 появился!
// ...
// Враг #5 появился!`}</pre>
                </div>

                <p className="text-[#4A3728] leading-relaxed mb-4">Как это работает пошагово:</p>
                <ol className="space-y-2 text-[#4A3728] leading-relaxed mb-6">
                  <li><strong>1.</strong> Создаём <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">i = 1</code></li>
                  <li><strong>2.</strong> Проверяем: <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">i &lt;= 5</code>? Да → выполняем блок</li>
                  <li><strong>3.</strong> Делаем <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">i++</code> (i становится 2)</li>
                  <li><strong>4.</strong> Снова проверяем условие. Повторяем, пока i не станет 6.</li>
                </ol>

                <div className="bg-[#622024]/10 border border-[#622024]/30 rounded-lg p-4">
                  <p className="text-sm text-[#622024]">
                    <strong>⚠ Бесконечный цикл:</strong> если условие никогда не станет false, цикл будет крутиться вечно.
                    Например: <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded font-mono text-[#622024]">for (;;) { }</code> или <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded font-mono text-[#622024]">while (true) { }</code>.
                    Игра зависнет!
                  </p>
                </div>
              </section>

              <section id="foreach" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Цикл foreach</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Используется для перебора коллекций — массивов, списков, строк.
                  Не нужно думать о счётчике, просто "возьми каждый элемент и сделай что-то".
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`// Перебираем все предметы в инвентаре
string[] inventory = { "Меч", "Щит", "Зелье" };

foreach (string item in inventory)
{
    Debug.Log($"Найден предмет: {item}");
}

// Выведет:
// Найден предмет: Меч
// Найден предмет: Щит
// Найден предмет: Зелье`}</pre>
                </div>

                <p className="text-[#4A3728] leading-relaxed mb-4">
                  Можно перебирать даже строки — они состоят из символов:
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`foreach (char c in "Unity")
{
    Debug.Log(c);
}

// Выведет: U, n, i, t, y (по одному символу)`}</pre>
                </div>

                <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-4">
                  <p className="text-sm text-[#4A3728]">
                    <strong className="text-[#622024]">Когда использовать foreach?</strong> Когда тебе не важен номер элемента,
                    а нужно просто пройтись по всем. Например, "нанести урон всем врагам в списке".
                  </p>
                </div>
              </section>

              <section id="while" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Циклы while и do...while</h2>

                <h3 className="text-xl font-semibold mb-4 text-[#25344F]">while — сначала проверь, потом делай</h3>
                <p className="text-[#4A3728] leading-relaxed mb-4">
                  Цикл работает, пока условие true. Если условие сразу false — цикл не выполнится ни разу.
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`// Наносим урон, пока враг жив
int enemyHealth = 100;
int damage = 30;

while (enemyHealth > 0)
{
    enemyHealth -= damage;
    Debug.Log($"Враг получил {damage} урона. Здоровье: {enemyHealth}");
}

Debug.Log("Враг побеждён!");`}</pre>
                </div>

                <h3 className="text-xl font-semibold mb-4 mt-8 text-[#25344F]">do...while — сначала сделай, потом проверь</h3>
                <p className="text-[#4A3728] leading-relaxed mb-4">
                  Отличие от while: код выполнится <strong className="text-[#622024]">хотя бы один раз</strong>, даже если условие false.
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`// Меню выбора: спросим хотя бы раз
int choice;
do
{
    Debug.Log("1. Атаковать  2. Защититься  3. Сбежать");
    // choice = ... (ввод игрока)
} while (choice != 3);

Debug.Log("Игрок сбежал!");`}</pre>
                </div>

                <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-4">
                  <p className="text-sm text-[#4A3728]">
                    <strong className="text-[#622024]">Разница:</strong> <code className="font-mono text-[#622024]">while</code> — "пока можешь, делай".
                    <code className="font-mono text-[#622024]">do...while</code> — "сделай хотя бы раз, потом решай".
                  </p>
                </div>
              </section>

              <section id="break-continue" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">break и continue</h2>

                <h3 className="text-xl font-semibold mb-4 text-[#25344F]">break — выйти из цикла</h3>
                <p className="text-[#4A3728] leading-relaxed mb-4">
                  Останавливает цикл полностью. Используется, когда дальше искать бессмысленно.
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`// Ищем первого живого врага
for (int i = 0; i < enemies.Length; i++)
{
    if (enemies[i].health > 0)
    {
        Debug.Log($"Нашёл живого врага #{i}");
        break; // дальше не ищем
    }
}`}</pre>
                </div>

                <h3 className="text-xl font-semibold mb-4 mt-8 text-[#25344F]">continue — пропустить итерацию</h3>
                <p className="text-[#4A3728] leading-relaxed mb-4">
                  Пропускает текущий шаг и переходит к следующему. Цикл не останавливается.
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`// Наносим урон всем, кроме союзников
foreach (var unit in units)
{
    if (unit.isAlly)
        continue; // пропускаем союзников

    unit.TakeDamage(10);
}`}</pre>
                </div>

                <div className="bg-[#622024]/10 border border-[#622024]/30 rounded-lg p-4">
                  <p className="text-sm text-[#622024]">
                    <strong>⚠ Запомни:</strong> <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded font-mono text-[#622024]">break</code> — стоп, выходим.
                    <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded font-mono text-[#622024]">continue</code> — пропускаем этот шаг, идём к следующему.
                  </p>
                </div>
              </section>

              <section id="simulator" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Попробуй сам</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Поменяй значения и нажми "Запустить" — увидишь, как работает цикл for в реальном времени.
                </p>

                <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-6 mb-6">
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-[#4A3728] mb-2">Начало (i =)</label>
                      <input
                        type="number"
                        value={start}
                        onChange={(e) => setStart(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-[#D8B993] bg-[#FFEEE0] rounded-md text-sm text-[#25344F] focus:outline-none focus:ring-2 focus:ring-[#622024]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#4A3728] mb-2">Конец (i &lt;)</label>
                      <input
                        type="number"
                        value={end}
                        onChange={(e) => setEnd(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-[#D8B993] bg-[#FFEEE0] rounded-md text-sm text-[#25344F] focus:outline-none focus:ring-2 focus:ring-[#622024]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#4A3728] mb-2">Шаг (i +=)</label>
                      <input
                        type="number"
                        value={step}
                        onChange={(e) => setStep(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-[#D8B993] bg-[#FFEEE0] rounded-md text-sm text-[#25344F] focus:outline-none focus:ring-2 focus:ring-[#622024]"
                      />
                    </div>
                  </div>

                  <button
                    onClick={runSimulation}
                    className="w-full bg-[#622024] text-white px-6 py-3 rounded-md font-medium hover:bg-[#4A181C] transition-colors mb-4"
                  >
                    Запустить цикл
                  </button>

                  <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-4 font-mono text-sm border border-[#677B91]/30">
                    <div className="text-[#677B91] mb-2">// Результат:</div>
                    {output.map((line, i) => (
                      <div key={i} className="text-[#D8B993]">{line}</div>
                    ))}
                  </div>
                </div>

                <p className="text-sm text-[#6F4D38]">
                  Попробуй: начало = 0, конец = 10, шаг = 2. Увидишь чётные числа от 0 до 8.
                </p>
              </section>

              <section id="practice" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Практика в Unity</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Сделаем систему волн врагов: спавним врагов циклом for, перебираем их через foreach,
                  и используем break, если игрок погиб.
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`using UnityEngine;

public class WaveSystem : MonoBehaviour
{
    public int enemyCount = 5;
    public int playerHealth = 100;
    public int damagePerEnemy = 25;

    void Start()
    {
        Debug.Log(" Начало волны ");

        // Спавним врагов циклом for
        for (int i = 1; i <= enemyCount; i++)
        {
            Debug.Log($"Враг #{i} появился!");

            // Игрок получает урон
            playerHealth -= damagePerEnemy;
            Debug.Log($"Здоровье игрока: {playerHealth}");

            // Если игрок погиб — выходим
            if (playerHealth <= 0)
            {
                Debug.Log("Игрок погиб! Волна провалена.");
                break;
            }
        }

        Debug.Log(" Волна завершена ");
    }
}`}</pre>
                </div>

                <ol className="space-y-3 text-[#4A3728] leading-relaxed">
                  <li><strong>1.</strong> Создай скрипт <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">WaveSystem</code> и повесь на объект.</li>
                  <li><strong>2.</strong> В Inspector поставь <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">enemyCount = 5</code>, <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">playerHealth = 100</code>, <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">damagePerEnemy = 25</code>.</li>
                  <li><strong>3.</strong> Нажми Play — увидишь, как игрок получает урон от каждого врага.</li>
                  <li><strong>4.</strong> Поменяй <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">damagePerEnemy = 30</code> — игрок погибнет на 4-м враге, цикл прервётся (break).</li>
                  <li><strong>5.</strong> Попробуй <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">enemyCount = 100</code> — увидишь, как цикл быстро справляется с большим количеством.</li>
                </ol>
              </section>

              <section id="quiz" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Мини-тест</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Проверь, как усвоил материал. Выбери ответ — сразу увидишь, правильно или нет.
                </p>

                <div className="space-y-6">
                  {quiz.map((q, qIndex) => (
                    <div key={qIndex} className="bg-[#D8B993]/20 border border-[#D8B993] rounded-lg p-6">
                      <p className="font-medium text-[#25344F] mb-4">
                        <span className="text-[#677B91] mr-2">{qIndex + 1}.</span>
                        {q.q}
                      </p>
                      <div className="space-y-2">
                        {q.options.map((option) => {
                          const isSelected = quizAnswers[qIndex] === option;
                          const isCorrect = quizResults[qIndex] && option === q.correct;
                          const isWrong = quizResults[qIndex] && isSelected && option !== q.correct;

                          return (
                            <button
                              key={option}
                              onClick={() => !quizResults[qIndex] && checkAnswer(qIndex, option)}
                              disabled={!!quizResults[qIndex]}
                              className={`w-full text-left px-4 py-3 rounded-md text-sm transition-colors ${
                                isCorrect
                                  ? 'bg-green-100 text-green-900 border border-green-300'
                                  : isWrong
                                  ? 'bg-red-100 text-red-900 border border-red-300'
                                  : isSelected
                                  ? 'bg-[#622024]/10 text-[#622024] border border-[#622024]/40'
                                  : 'bg-[#FFEEE0] text-[#4A3728] border border-[#D8B993] hover:bg-[#D8B993]/30'
                              } ${quizResults[qIndex] ? 'cursor-default' : 'cursor-pointer'}`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                      {quizResults[qIndex] && (
                        <p className={`mt-3 text-sm font-medium ${quizResults[qIndex] ? 'text-green-700' : 'text-red-700'}`}>
                          {quizResults[qIndex] ? '✓ Правильно!' : `✗ Неправильно. Правильный ответ: ${q.correct}`}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              <section id="video" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Видеоурок</h2>
                <div className="aspect-video rounded-lg overflow-hidden border border-[#D8B993] bg-[#25344F] flex items-center justify-center text-[#677B91]">
                  <p>Видео будет добавлено после записи</p>
                </div>
              </section>

              <nav className="flex justify-between pt-8 border-t border-[#D8B993]">
                <Link href="/lessons/3" className="text-sm font-medium text-[#6F4D38] hover:text-[#25344F] transition-colors">
                  &larr; Предыдущий: Условные выражения
                </Link>
                <Link href="/lessons/5" className="text-sm font-medium text-[#622024] hover:text-[#6F4D38] transition-colors">
                  Следующий: Методы &rarr;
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