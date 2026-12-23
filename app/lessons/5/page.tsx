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
  { id: 'theory', label: 'Что такое метод' },
  { id: 'define', label: 'Определение метода' },
  { id: 'call', label: 'Вызов метода' },
  { id: 'params', label: 'Методы с параметрами' },
  { id: 'return', label: 'Возврат значения' },
  { id: 'short', label: 'Короткая запись (=>)' },
  { id: 'simulator', label: 'Попробуй сам' },
  { id: 'practice', label: 'Практика в Unity' },
  { id: 'quiz', label: 'Мини-тест' },
  { id: 'video', label: 'Видеоурок' },
];

const cheatSheet = [
  { op: 'void', desc: 'ничего не возвращает', example: 'void Attack() { ... }', note: 'просто выполняет действие' },
  { op: 'int/string/bool', desc: 'возвращает значение', example: 'int GetDamage() { return 10; }', note: 'нужен return' },
  { op: 'параметры', desc: 'входные данные', example: 'void Heal(int amount)', note: 'передаём при вызове' },
  { op: 'return', desc: 'вернуть результат', example: 'return health;', note: 'завершает метод' },
  { op: '=>', desc: 'короткая запись', example: 'int GetHp() => 100;', note: 'если одна строка' },
];

export default function Lesson5Page() {
  const [simOutput, setSimOutput] = useState<string[]>([]);
  const [selectedMethod, setSelectedMethod] = useState('');

  const methods: Record<string, { code: string; output: string[] }> = {
    sayHello: {
      code: 'void SayHello() { Debug.Log("Привет!"); }',
      output: ['Вызов: SayHello();', '→ Привет!'],
    },
    attack: {
      code: 'void Attack() { Debug.Log("Удар мечом! -10 HP"); }',
      output: ['Вызов: Attack();', '→ Удар мечом! -10 HP'],
    },
    heal: {
      code: 'void Heal(int amount) { health += amount; }',
      output: ['Вызов: Heal(25);', '→ health стал 125 (было 100)'],
    },
    getDamage: {
      code: 'int GetDamage() { return 15; }',
      output: ['Вызов: int dmg = GetDamage();', '→ dmg = 15'],
    },
  };

  const runMethod = (key: string) => {
    setSelectedMethod(key);
    setSimOutput(methods[key].output);
  };

  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [quizResults, setQuizResults] = useState<Record<number, boolean>>({});

  const quiz = [
    {
      q: 'Что означает тип void перед названием метода?',
      options: ['Метод возвращает число', 'Метод ничего не возвращает', 'Метод не принимает параметров', 'Метод приватный'],
      correct: 'Метод ничего не возвращает',
    },
    {
      q: 'Как вызвать метод SayHello()?',
      options: ['SayHello', 'call SayHello()', 'SayHello();', 'run(SayHello)'],
      correct: 'SayHello();',
    },
    {
      q: 'Что делает оператор return в методе?',
      options: ['Завершает программу', 'Возвращает значение и завершает метод', 'Перезапускает метод', 'Выводит текст'],
      correct: 'Возвращает значение и завершает метод',
    },
    {
      q: 'Какая запись корректна для метода с параметром?',
      options: ['void Heal(int amount)', 'void Heal amount', 'Heal(void int)', 'void Heal = int amount'],
      correct: 'void Heal(int amount)',
    },
    {
      q: 'Что выведет: int GetX() => 5;  Debug.Log(GetX());',
      options: ['GetX', '5', '=> 5', 'Ошибку'],
      correct: '5',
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
                    : l.id === 5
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
                <div className="text-sm font-mono text-[#677B91] mb-3">Урок 05</div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-[#25344F]">Методы в C#</h1>
                <p className="text-lg text-[#6F4D38] leading-relaxed">
                  Учимся создавать свои команды для программы. Методы — это именованные блоки кода,
                  которые можно вызывать много раз. Разбираем параметры, возврат значений и короткую запись.
                </p>
              </header>

              <section id="theory" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Что такое метод?</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Представь, что ты играешь в RPG. У персонажа есть действия: <strong className="text-[#622024]">атаковать</strong>, <strong className="text-[#622024]">лечиться</strong>,
                  <strong className="text-[#622024]"> открыть инвентарь</strong>. Каждое действие — это набор инструкций: анимация, звук, изменение здоровья.
                </p>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Писать эти инструкции каждый раз, когда персонаж атакует? Нет. Мы один раз создаём <strong className="text-[#622024]">метод</strong> —
                  именованный блок кода — и вызываем его, когда нужно.
                </p>

                <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-5 mb-6">
                  <p className="text-[#4A3728] mb-2">Аналогия из жизни:</p>
                  <p className="text-[#4A3728] text-sm">
                    <strong className="text-[#622024]">Метод</strong> — это как рецепт в кулинарной книге. Ты один раз записал, как готовить борщ,
                    и можешь готовить его хоть каждый день, просто открыв рецепт.
                    Не нужно каждый раз вспоминать все шаги.
                  </p>
                </div>

                <p className="text-[#4A3728] leading-relaxed">
                  В C# методы есть везде. Ты уже использовал <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">Debug.Log()</code> —
                  это метод, который выводит текст в консоль. Кто-то один раз написал его внутри Unity,
                  а ты просто вызываешь, когда нужно.
                </p>
              </section>

              <section id="define" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Определение метода</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Метод состоит из четырёх частей:
                </p>

                <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-5 mb-6">
                  <p className="text-[#4A3728] font-mono text-sm mb-3">
                    <span className="text-[#622024] font-semibold">тип_возврата</span> <span className="text-[#25344F] font-semibold">Название</span>(<span className="text-[#677B91] font-semibold">параметры</span>)
                    <br />
                    {'{'} <span className="text-[#6F4D38]">тело метода</span> {'}'}
                  </p>
                  <ul className="space-y-1 text-[#4A3728] text-sm">
                    <li>• <strong className="text-[#622024]">Тип возврата</strong> — что метод вернёт (int, string, void если ничего)</li>
                    <li>• <strong className="text-[#622024]">Название</strong> — имя метода (обычно с большой буквы)</li>
                    <li>• <strong className="text-[#622024]">Параметры</strong> — входные данные (могут быть пустыми)</li>
                    <li>• <strong className="text-[#622024]">Тело</strong> — код, который выполняется при вызове</li>
                  </ul>
                </div>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`// Простой метод без параметров и возврата
void SayHello()
{
    Debug.Log("Привет!");
}`}</pre>
                </div>

                <p className="text-[#4A3728] leading-relaxed">
                  Здесь <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">void</code> означает "ничего не возвращает" —
                  метод просто выполняет действие (выводит текст).
                </p>
              </section>

              <section id="call" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Вызов метода</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Определить метод — это как записать рецепт. Но чтобы блюдо приготовилось, нужно его <strong className="text-[#622024]">вызвать</strong>.
                  Вызов — это имя метода со скобками:
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`void SayHello()
{
    Debug.Log("Привет!");
}

// Вызываем метод — он выполнится
SayHello();   // Выведет: Привет!
SayHello();   // Снова: Привет!`}</pre>
                </div>

                <p className="text-[#4A3728] leading-relaxed mb-4">
                  Главное преимущество методов — <strong className="text-[#622024]">переиспользование</strong>. Написал один раз, вызывай сколько хочешь.
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`void SayHelloRu() { Debug.Log("Привет"); }
void SayHelloEn() { Debug.Log("Hello"); }
void SayHelloFr() { Debug.Log("Salut"); }

string language = "ru";

if (language == "ru") SayHelloRu();
else if (language == "en") SayHelloEn();
else if (language == "fr") SayHelloFr();

// Выведет: Привет`}</pre>
                </div>
              </section>

              <section id="params" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Методы с параметрами</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Параметры — это данные, которые мы передаём в метод при вызове.
                  Как ингредиенты в рецепт: один и тот же борщ, но с разным количеством соли.
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`// Метод принимает параметр amount
void Heal(int amount)
{
    health += amount;
    Debug.Log($"Лечение на {amount}. HP: {health}");
}

int health = 100;

Heal(25);   // health стал 125
Heal(50);   // health стал 175`}</pre>
                </div>

                <p className="text-[#4A3728] leading-relaxed mb-4">
                  Можно передавать несколько параметров через запятую:
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`void SetPosition(float x, float y, float z)
{
    Debug.Log($"Позиция: ({x}, {y}, {z})");
}

SetPosition(10.5f, 0f, -3.2f);
// Выведет: Позиция: (10.5, 0, -3.2)`}</pre>
                </div>

                <div className="bg-[#622024]/10 border border-[#622024]/30 rounded-lg p-4">
                  <p className="text-sm text-[#622024]">
                    <strong>⚠ Важно:</strong> типы параметров при вызове должны совпадать.
                    Если метод ждёт <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded font-mono text-[#622024]">int</code>, а ты передаёшь <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded font-mono text-[#622024]">string</code> — будет ошибка.
                  </p>
                </div>
              </section>

              <section id="return" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Возврат значения (return)</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Метод может не только выполнять действия, но и <strong className="text-[#622024]">возвращать результат</strong>.
                  Для этого вместо <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">void</code> указываем тип возврата и используем <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">return</code>.
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`// Метод возвращает int
int GetDamage()
{
    return 15;
}

// Вызываем и сохраняем результат
int damage = GetDamage();  // damage = 15
Debug.Log($"Урон: {damage}");`}</pre>
                </div>

                <p className="text-[#4A3728] leading-relaxed mb-4">
                  <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">return</code> делает две вещи:
                </p>
                <ol className="space-y-2 text-[#4A3728] leading-relaxed mb-6">
                  <li><strong>1.</strong> Возвращает значение туда, откуда вызвали метод</li>
                  <li><strong>2.</strong> <strong className="text-[#622024]">Завершает</strong> метод — код после return не выполнится</li>
                </ol>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`int GetHealthStatus(int health)
{
    if (health <= 0)
        return 0;   // метод завершится здесь
    
    if (health < 30)
        return 1;   // а сюда не дойдёт
    
    return 2;       // выполнится, только если health >= 30
}`}</pre>
                </div>

                <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-4">
                  <p className="text-sm text-[#4A3728]">
                    <strong className="text-[#622024]">💡 Правило:</strong> если метод возвращает значение (не void),
                    он <strong className="text-[#622024]">обязан</strong> вернуть его во всех ветках кода. Иначе компилятор выдаст ошибку.
                  </p>
                </div>
              </section>

              <section id="short" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Короткая запись (=&gt;)</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Если метод содержит <strong className="text-[#622024]">только одну инструкцию</strong>, его можно записать короче — через стрелку <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">=&gt;</code>.
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`// Обычная запись
int GetMaxHealth()
{
    return 100;
}

// Короткая запись — то же самое
int GetMaxHealth() => 100;

// С параметром
int Add(int a, int b) => a + b;

// Вызов
int result = Add(5, 3);  // result = 8`}</pre>
                </div>

                <p className="text-[#4A3728] leading-relaxed">
                  Короткая запись удобна для простых методов-вычислений. Но если внутри несколько строк или условия —
                  используй обычную запись с фигурными скобками.
                </p>
              </section>

              <section id="simulator" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Попробуй сам</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Выбери метод и нажми на него — увидишь, как он определяется и что выводит при вызове.
                </p>

                <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-6 mb-6">
                  <p className="text-sm text-[#6F4D38] mb-4">Нажми на метод, чтобы "вызвать" его:</p>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {Object.entries(methods).map(([key, method]) => (
                      <button
                        key={key}
                        onClick={() => runMethod(key)}
                        className={`text-left px-4 py-3 rounded-md text-sm font-mono transition-colors ${
                          selectedMethod === key
                            ? 'bg-[#622024] text-white'
                            : 'bg-[#FFEEE0] text-[#4A3728] border border-[#D8B993] hover:bg-[#D8B993]/40'
                        }`}
                      >
                        {key === 'sayHello' && 'SayHello()'}
                        {key === 'attack' && 'Attack()'}
                        {key === 'heal' && 'Heal(25)'}
                        {key === 'getDamage' && 'GetDamage()'}
                      </button>
                    ))}
                  </div>

                  {selectedMethod && (
                    <div className="mb-4">
                      <p className="text-xs text-[#677B91] mb-2">Определение метода:</p>
                      <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-3 font-mono text-xs border border-[#677B91]/30">
                        {methods[selectedMethod].code}
                      </div>
                    </div>
                  )}

                  <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-4 font-mono text-sm border border-[#677B91]/30">
                    <div className="text-[#677B91] mb-2">// Консоль:</div>
                    {simOutput.map((line, i) => (
                      <div key={i} className="text-[#D8B993]">{line}</div>
                    ))}
                  </div>
                </div>
              </section>

              <section id="practice" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Практика в Unity</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Сделаем класс персонажа с методами: атака, лечение, получение урона и проверка статуса.
                </p>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 overflow-x-auto mb-6 border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`using UnityEngine;

public class Player : MonoBehaviour
{
    public int health = 100;
    public int maxHealth = 100;
    public int attackDamage = 15;

    void Start()
    {
        Attack();
        Heal(30);
        TakeDamage(50);
        Debug.Log(GetStatus());
    }

    // Метод атаки — ничего не возвращает
    void Attack()
    {
        Debug.Log($"Атака! Урон: {attackDamage}");
    }

    // Метод лечения — принимает параметр
    void Heal(int amount)
    {
        health += amount;
        if (health > maxHealth)
            health = maxHealth;
        Debug.Log($"Лечение +{amount}. HP: {health}");
    }

    // Метод получения урона
    void TakeDamage(int damage)
    {
        health -= damage;
        if (health < 0) health = 0;
        Debug.Log($"Получен урон {damage}. HP: {health}");
    }

    // Метод возвращает строку со статусом
    string GetStatus()
    {
        if (health <= 0) return "Мёртв";
        if (health < 30) return "Критическое состояние";
        return "В бою";
    }
}`}</pre>
                </div>

                <ol className="space-y-3 text-[#4A3728] leading-relaxed">
                  <li><strong>1.</strong> Создай скрипт <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">Player</code> и повесь на объект.</li>
                  <li><strong>2.</strong> В Inspector поменяй значения: <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">health = 50</code>, <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">attackDamage = 25</code>.</li>
                  <li><strong>3.</strong> Нажми Play и смотри консоль — методы вызовутся по порядку из Start().</li>
                  <li><strong>4.</strong> Попробуй поставить <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">health = 10</code> — статус изменится на "Критическое состояние".</li>
                  <li><strong>5.</strong> Добавь свой метод, например <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">void Jump()</code>, и вызови его в Start().</li>
                </ol>
              </section>

              <section id="quiz" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Мини-тест</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Проверь, как усвоил материал. Выбери ответ — сразу увидишь результат.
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
                <Link href="/lessons/4" className="text-sm font-medium text-[#6F4D38] hover:text-[#25344F] transition-colors">
                  &larr; Предыдущий: Циклы
                </Link>
                <Link href="/lessons/6" className="text-sm text-[#B0A08A] cursor-not-allowed">
                  Следующий урок скоро &rarr;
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