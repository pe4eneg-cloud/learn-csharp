'use client';

import { useState } from 'react';
import Link from 'next/link';
import MobileMenu from '@/components/MobileMenu';

const unityLessons = [
  { id: 1, title: 'Знакомство с интерфейсом Unity', description: 'Окна Scene, Game, Hierarchy, Project, Inspector.' },
  { id: 2, title: 'GameObject и компоненты', description: 'Что такое GameObject, как добавлять компоненты.' },
  { id: 3, title: 'Transform — позиция, поворот, масштаб', description: 'Координаты в Unity, оси X/Y/Z.' },
  { id: 4, title: 'Работа со скриптами', description: 'Скоро будет доступно.', locked: true },
  { id: 5, title: 'Физика в Unity', description: 'Скоро будет доступно.', locked: true },
  { id: 6, title: 'Камера и свет', description: 'Скоро будет доступно.', locked: true },
  { id: 7, title: 'Сборка проекта', description: 'Скоро будет доступно.', locked: true },
];

const toc = [
  { id: 'intro', label: 'Что такое Unity' },
  { id: 'windows', label: 'Главные окна' },
  { id: 'scene-view', label: 'Окно Scene' },
  { id: 'hierarchy', label: 'Окно Hierarchy' },
  { id: 'project', label: 'Окно Project' },
  { id: 'inspector', label: 'Окно Inspector' },
  { id: 'practice', label: 'Практика' },
  { id: 'quiz', label: 'Мини-тест' },
];

const cheatSheet = [
  { key: 'Q W E R', desc: 'инструменты: рука, движение, вращение, масштаб' },
  { key: 'F', desc: 'сфокусироваться на объекте' },
  { key: 'Ctrl + D', desc: 'дублировать объект' },
  { key: 'Ctrl + Z', desc: 'отменить действие' },
  { key: 'Пробел', desc: 'запустить/остановить игру' },
  { key: 'Alt + ЛКМ', desc: 'вращать камеру в Scene' },
  { key: 'Колёсико', desc: 'приближение/отдаление' },
];

const quizData = [
  {
    q: 'В каком окне ты расставляешь объекты?',
    options: ['Game', 'Scene', 'Project', 'Console'],
    correct: 'Scene',
  },
  {
    q: 'Где находится список всех объектов на сцене?',
    options: ['Project', 'Inspector', 'Hierarchy', 'Console'],
    correct: 'Hierarchy',
  },
  {
    q: 'Какая клавиша фокусирует камеру на объекте?',
    options: ['G', 'F', 'H', 'Space'],
    correct: 'F',
  },
  {
    q: 'Где хранятся все файлы проекта (скрипты, модели)?',
    options: ['Hierarchy', 'Scene', 'Project', 'Inspector'],
    correct: 'Project',
  },
];

export default function UnityLesson1Page() {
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
            <Link href="/lessons" className="text-sm px-3 py-2 rounded-md text-[#D8B993]/80 hover:bg-[#25344F] hover:text-white transition-colors">
              📘 Основы C#
            </Link>
            <Link href="/unity" className="text-sm px-3 py-2 rounded-md bg-[#677B91] text-white font-medium">
              🎮 Введение в Unity
            </Link>
          </nav>

          <div className="text-xs uppercase tracking-wider text-[#677B91] mb-3">Уроки Unity</div>
          <nav className="flex flex-col gap-1 mb-8">
            {unityLessons.map((l) => (
              <Link
                key={l.id}
                href={l.locked ? '#' : `/unity/${l.id}`}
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

          <Link href="/unity" className="mt-auto text-sm text-[#677B91] hover:text-white transition-colors">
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
                <div className="text-sm font-mono text-[#677B91] mb-3">Unity · Урок 01</div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-[#25344F]">Знакомство с интерфейсом Unity</h1>
                <p className="text-lg text-[#6F4D38] leading-relaxed">
                  Разбираемся, как устроен редактор Unity. Изучаем главные окна и горячие клавиши,
                  без которых невозможно работать.
                </p>
              </header>

              <section id="intro" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Что такое Unity?</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  <strong className="text-[#622024]">Unity</strong> — это игровой движок, программа, в которой создаются игры.
                  На нём сделаны <em>Hollow Knight</em>, <em>Cuphead</em>, <em>Among Us</em>, <em>Escape from Tarkov</em> и тысячи других.
                </p>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Unity бесплатен для обучения и небольших проектов. Он работает на Windows и Mac,
                  а игры можно собирать под PC, телефоны, консоли и даже веб.
                </p>
                <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-5">
                  <p className="text-[#4A3728] font-medium mb-2">Что нужно для старта:</p>
                  <ul className="space-y-1 text-[#4A3728] text-sm">
                    <li>• <strong className="text-[#622024]">Unity Hub</strong> — менеджер версий Unity (скачать с unity.com)</li>
                    <li>• <strong className="text-[#622024]">Unity Editor</strong> — сам редактор (версия 2022 LTS или новее)</li>
                    <li>• <strong className="text-[#622024]">Visual Studio</strong> — редактор кода (устанавливается вместе с Unity)</li>
                  </ul>
                </div>
              </section>

              <section id="windows" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Главные окна редактора</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Когда ты открываешь Unity, видишь несколько панелей. Каждая отвечает за свою задачу.
                  Давай разберём пять главных.
                </p>

                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { name: 'Scene', desc: '3D-вид сцены. Здесь ты расставляешь объекты.' },
                    { name: 'Game', desc: 'То, как игру видит игрок. Показывает результат при нажатии Play.' },
                    { name: 'Hierarchy', desc: 'Список всех объектов на сцене. Как оглавление.' },
                    { name: 'Project', desc: 'Все файлы проекта: скрипты, модели, текстуры, звуки.' },
                    { name: 'Inspector', desc: 'Свойства выбранного объекта. Здесь настраиваем всё.' },
                  ].map((w) => (
                    <div key={w.name} className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-4">
                      <h3 className="font-semibold mb-1 text-[#25344F]">{w.name}</h3>
                      <p className="text-sm text-[#6F4D38]">{w.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section id="scene-view" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Окно Scene</h2>
                <p className="text-[#4A3728] leading-relaxed mb-4">
                  Это твоё рабочее пространство. Здесь ты видишь сцену в 3D и расставляешь объекты.
                </p>
                <p className="text-[#4A3728] leading-relaxed mb-4">
                  <strong className="text-[#622024]">Управление камерой в Scene:</strong>
                </p>
                <ul className="space-y-2 text-[#4A3728] leading-relaxed">
                  <li>• <strong className="text-[#622024]">Alt + ЛКМ</strong> — вращать камеру вокруг точки</li>
                  <li>• <strong className="text-[#622024]">Alt + ПКМ</strong> — перемещать камеру (панорама)</li>
                  <li>• <strong className="text-[#622024]">Колёсико мыши</strong> — приближать/отдалять</li>
                  <li>• <strong className="text-[#622024]">F</strong> — сфокусироваться на выбранном объекте</li>
                </ul>
                <div className="bg-[#622024]/10 border border-[#622024]/30 rounded-lg p-4 mt-4">
                  <p className="text-sm text-[#622024]">
                    <strong>⚠ Запомни:</strong> Scene — это вид редактора. Game — это вид игрока.
                    Не путай их: в Scene ты строишь, в Game — тестируешь.
                  </p>
                </div>
              </section>

              <section id="hierarchy" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Окно Hierarchy</h2>
                <p className="text-[#4A3728] leading-relaxed mb-4">
                  Здесь список всех объектов на сцене. Каждый куб, камера, свет — всё здесь.
                </p>
                <p className="text-[#4A3728] leading-relaxed mb-4">
                  <strong className="text-[#622024]">Основные действия:</strong>
                </p>
                <ul className="space-y-2 text-[#4A3728] leading-relaxed">
                  <li>• <strong className="text-[#622024]">ПКМ → 3D Object</strong> — создать новый объект (куб, сферу, камеру)</li>
                  <li>• <strong className="text-[#622024]">Перетащить объект на другой</strong> — сделать дочерним (родитель-потомок)</li>
                  <li>• <strong className="text-[#622024]">Delete</strong> — удалить выбранный объект</li>
                  <li>• <strong className="text-[#622024]">Ctrl + D</strong> — дублировать объект</li>
                </ul>
              </section>

              <section id="project" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Окно Project</h2>
                <p className="text-[#4A3728] leading-relaxed mb-4">
                  Это файловый менеджер твоего проекта. Все ассеты (модели, текстуры, скрипты, звуки)
                  лежат здесь.
                </p>
                <p className="text-[#4A3728] leading-relaxed mb-4">
                  <strong className="text-[#622024]">Важные папки:</strong>
                </p>
                <ul className="space-y-2 text-[#4A3728] leading-relaxed">
                  <li>• <strong className="text-[#622024]">Assets/Scripts</strong> — сюда клади C# скрипты</li>
                  <li>• <strong className="text-[#622024]">Assets/Prefabs</strong> — готовые объекты-заготовки</li>
                  <li>• <strong className="text-[#622024]">Assets/Scenes</strong> — файлы сцен (.unity)</li>
                </ul>
                <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-4 mt-4">
                  <p className="text-sm text-[#4A3728]">
                    <strong className="text-[#622024]">💡 Совет:</strong> сразу наведи порядок в папках. Через месяц скажешь себе спасибо.
                  </p>
                </div>
              </section>

              <section id="inspector" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Окно Inspector</h2>
                <p className="text-[#4A3728] leading-relaxed mb-4">
                  Показывает свойства выбранного объекта. Здесь ты меняешь позицию, цвет, размер,
                  добавляешь компоненты.
                </p>
                <p className="text-[#4A3728] leading-relaxed mb-4">
                  <strong className="text-[#622024]">Что можно делать:</strong>
                </p>
                <ul className="space-y-2 text-[#4A3728] leading-relaxed">
                  <li>• Менять позицию, поворот, масштаб (компонент Transform)</li>
                  <li>• Добавлять компоненты кнопкой <strong className="text-[#622024]">Add Component</strong></li>
                  <li>• Настраивать параметры компонентов (цвет света, массу Rigidbody и т.д.)</li>
                  <li>• Перетаскивать объекты из Hierarchy прямо в поля компонентов</li>
                </ul>
              </section>

              <section id="practice" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Практика</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Создадим простую сцену: куб на плоскости с камерой и светом.
                </p>
                <ol className="space-y-3 text-[#4A3728] leading-relaxed">
                  <li><strong>1.</strong> Открой Unity → New Project → 3D Core → Create.</li>
                  <li><strong>2.</strong> В Hierarchy нажми ПКМ → 3D Object → Plane. Появится плоскость (пол).</li>
                  <li><strong>3.</strong> ПКМ → 3D Object → Cube. Куб появится в центре сцены.</li>
                  <li><strong>4.</strong> Выбери куб. В Inspector найди Transform → поменяй Position Y на 0.5 (чтобы куб стоял на полу).</li>
                  <li><strong>5.</strong> Нажми <strong className="text-[#622024]">Play</strong> (треугольник вверху). Увидишь сцену глазами камеры.</li>
                  <li><strong>6.</strong> Нажми Play ещё раз, чтобы выйти из режима игры.</li>
                  <li><strong>7.</strong> Попробуй горячие клавиши: <strong className="text-[#622024]">W</strong> (двигать), <strong className="text-[#622024]">E</strong> (вращать), <strong className="text-[#622024]">R</strong> (масштаб).</li>
                </ol>
              </section>

              <section id="quiz" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Мини-тест</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Проверь, как запомнил интерфейс.
                </p>

                <div className="space-y-6">
                  {quizData.map((q, qIndex) => (
                    <QuizCard key={qIndex} index={qIndex} question={q} />
                  ))}
                </div>
              </section>

              <nav className="flex justify-between pt-8 border-t border-[#D8B993]">
                <Link href="/unity" className="text-sm font-medium text-[#6F4D38] hover:text-[#25344F] transition-colors">
                  &larr; К списку уроков Unity
                </Link>
                <Link href="/unity/2" className="text-sm font-medium text-[#622024] hover:text-[#6F4D38] transition-colors">
                  Следующий: GameObject и компоненты &rarr;
                </Link>
              </nav>
            </article>

            {/* Памятка — прилегает прямо к тексту */}
            <aside className="hidden xl:block w-72 shrink-0">
              <div className="sticky top-8">
                <div className="text-xs uppercase tracking-wider text-[#677B91] mb-3">Горячие клавиши</div>
                <div className="bg-[#D8B993]/30 rounded-lg p-4 border border-[#D8B993]">
                  <ul className="space-y-3">
                    {cheatSheet.map((item) => (
                      <li key={item.key} className="text-sm">
                        <div className="flex items-baseline gap-2">
                          <code className="font-mono text-[#622024] font-semibold">{item.key}</code>
                        </div>
                        <span className="text-[#6F4D38] text-xs">{item.desc}</span>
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

function QuizCard({ index, question }: { index: number; question: { q: string; options: string[]; correct: string } }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const check = (option: string) => {
    if (checked) return;
    setSelected(option);
    setChecked(true);
  };

  const isCorrect = selected === question.correct;

  return (
    <div className="bg-[#D8B993]/20 border border-[#D8B993] rounded-lg p-6">
      <p className="font-medium text-[#25344F] mb-4">
        <span className="text-[#677B91] mr-2">{index + 1}.</span>
        {question.q}
      </p>
      <div className="space-y-2">
        {question.options.map((option) => {
          const isSelected = selected === option;
          const isRight = checked && option === question.correct;
          const isWrong = checked && isSelected && option !== question.correct;

          return (
            <button
              key={option}
              onClick={() => check(option)}
              disabled={checked}
              className={`w-full text-left px-4 py-3 rounded-md text-sm transition-colors ${
                isRight
                  ? 'bg-green-100 text-green-900 border border-green-300'
                  : isWrong
                  ? 'bg-red-100 text-red-900 border border-red-300'
                  : isSelected
                  ? 'bg-[#622024]/10 text-[#622024] border border-[#622024]/40'
                  : 'bg-[#FFEEE0] text-[#4A3728] border border-[#D8B993] hover:bg-[#D8B993]/30'
              } ${checked ? 'cursor-default' : 'cursor-pointer'}`}
            >
              {option}
            </button>
          );
        })}
      </div>
      {checked && (
        <p className={`mt-3 text-sm font-medium ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
          {isCorrect ? '✓ Правильно!' : `✗ Неправильно. Правильный ответ: ${question.correct}`}
        </p>
      )}
    </div>
  );
}