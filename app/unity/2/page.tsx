'use client';

import { useState } from 'react';
import Link from 'next/link';
import MobileMenu from '@/components/MobileMenu';

const unityLessons = [
  { id: 1, title: 'Знакомство с интерфейсом Unity', description: 'Окна Scene, Game, Hierarchy, Project, Inspector.' },
  { id: 2, title: 'Создание 2D-платформера', description: 'Делаем игру в стиле Doodle Jump с нуля.' },
  { id: 3, title: 'Transform — позиция, поворот, масштаб', description: 'Координаты в Unity, оси X/Y/Z.' },
  { id: 4, title: 'Работа со скриптами', description: 'Скоро будет доступно.', locked: true },
  { id: 5, title: 'Физика в Unity', description: 'Скоро будет доступно.', locked: true },
  { id: 6, title: 'Камера и свет', description: 'Скоро будет доступно.', locked: true },
  { id: 7, title: 'Сборка проекта', description: 'Скоро будет доступно.', locked: true },
];

const toc = [
  { id: 'intro', label: 'Введение' },
  { id: 'stage1', label: 'Этап 1. Создаём объекты' },
  { id: 'stage2', label: 'Этап 2. Пишем скрипты' },
  { id: 'stage3', label: 'Этап 3. Привязка скриптов' },
  { id: 'build', label: 'Сборка на телефон' },
  { id: 'quiz', label: 'Мини-тест' },
  { id: 'conclusion', label: 'Заключение' },
];

const cheatSheet = [
  { key: 'Ctrl + S', desc: 'сохранить сцену' },
  { key: 'Ctrl + P', desc: 'запустить игру' },
  { key: 'Rigidbody2D', desc: 'физика для 2D' },
  { key: 'BoxCollider2D', desc: 'столкновения для квадрата' },
  { key: 'CircleCollider2D', desc: 'столкновения для круга' },
  { key: 'Prefab', desc: 'заготовка объекта' },
  { key: 'Tag "Platform"', desc: 'метка для платформ' },
];

const quizData = [
  {
    q: 'Какой компонент отвечает за физику в 2D?',
    options: ['Rigidbody', 'Rigidbody2D', 'Physics2D', 'Collider2D'],
    correct: 'Rigidbody2D',
  },
  {
    q: 'Что такое префаб?',
    options: ['Текстура', 'Заготовка объекта для многократного использования', 'Звуковой файл', 'Скрипт'],
    correct: 'Заготовка объекта для многократного использования',
  },
  {
    q: 'Какой метод вызывается при столкновении?',
    options: ['OnCollisionEnter2D', 'OnTriggerEnter', 'Update', 'Start'],
    correct: 'OnCollisionEnter2D',
  },
  {
    q: 'Как перезапустить сцену в Unity?',
    options: ['Application.Quit()', 'SceneManager.LoadScene(0)', 'Destroy(this)', 'Game.Restart()'],
    correct: 'SceneManager.LoadScene(0)',
  },
];

export default function UnityLesson2Page() {
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [quizResults, setQuizResults] = useState<Record<number, boolean>>({});

  const checkAnswer = (qIndex: number, answer: string) => {
    const isCorrect = answer === quizData[qIndex].correct;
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

          <div className="text-xs uppercase tracking-wider text-[#677B91] mb-3">Разделы</div>
          <nav className="flex flex-col gap-1 mb-8">
            <Link href="/lessons" className="text-sm px-3 py-2 rounded-md text-[#D8B993]/80 hover:bg-[#25344F] hover:text-white transition-colors">
               Основы C#
            </Link>
            <Link href="/unity" className="text-sm px-3 py-2 rounded-md bg-[#677B91] text-white font-medium">
               Введение в Unity
            </Link>
            <Link href="/inventory" className="text-sm px-3 py-2 rounded-md text-[#D8B993]/80 hover:bg-[#25344F] hover:text-white transition-colors">
               Инвентарь Unity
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

          <Link href="/unity" className="mt-auto text-sm text-[#677B91] hover:text-white transition-colors">
            &larr; К списку уроков
          </Link>
        </aside>

        {/* Мобильные бургеры */}
        <MobileMenu toc={toc} cheatSheet={cheatSheet} cheatLabel="Подсказки" />

        {/* Центрированная область */}
        <div className="flex-1 min-w-0 flex justify-center">
          <div className="flex gap-10 w-full max-w-6xl px-6 md:px-10 py-16">

            {/* Основной контент */}
            <article className="flex-1 min-w-0 max-w-3xl">
              <header className="mb-12">
                <div className="text-sm font-mono text-[#677B91] mb-3">Unity · Урок 02</div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-[#25344F]">Создание 2D-платформера</h1>
                <p className="text-lg text-[#6F4D38] leading-relaxed">
                  Делаем игру в стиле <strong className="text-[#622024]">Doodle Jump</strong> с нуля. Без внешних ассетов, только стандартные примитивы Unity.
                  Кроссплатформенно: работает и на ПК, и на телефоне.
                </p>
              </header>

              {/* Введение */}
              <section id="intro" className="mb-14 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">Добро пожаловать в мир разработки игр!</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Если вы только начинаете свой путь в Unity и боитесь утонуть в сложных 3D-моделях, запутанных интерфейсах и горах кода — этот урок для вас. Сегодня мы создадим классический 2D-платформер в стиле <strong className="text-[#622024]">«Doodle Jump»</strong>, где шарик бесконечно прыгает по платформам, поднимаясь всё выше.
                </p>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Почему этот проект идеален для первого урока?
                </p>
                <div className="space-y-4 mb-6">
                  <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-4 flex gap-4">
                    <span className="text-2xl shrink-0"></span>
                    <div>
                      <h4 className="font-semibold text-[#25344F] mb-1">Максимальная простота</h4>
                      <p className="text-sm text-[#4A3728]">Используем только стандартные примитивы Unity (круг и квадрат). Никаких внешних картинок и ассетов.</p>
                    </div>
                  </div>
                  <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-4 flex gap-4">
                    <span className="text-2xl shrink-0"></span>
                    <div>
                      <h4 className="font-semibold text-[#25344F] mb-1">Кроссплатформенность «из коробки»</h4>
                      <p className="text-sm text-[#4A3728]">Игра сразу работает и на ПК (клавиатура), и на смартфонах (касания экрана).</p>
                    </div>
                  </div>
                  <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-4 flex gap-4">
                    <span className="text-2xl shrink-0"></span>
                    <div>
                      <h4 className="font-semibold text-[#25344F] mb-1">Никакой каши в голове</h4>
                      <p className="text-sm text-[#4A3728]">Урок разбит на жёсткие этапы: сначала объекты, потом скрипты, потом сборка. Вы точно не запутаетесь.</p>
                    </div>
                  </div>
                </div>
                <div className="bg-[#25344F]/10 border-l-4 border-[#622024] rounded-r-lg p-4">
                  <p className="text-[#4A3728]">
                    <strong className="text-[#622024]"> Приготовьте Unity</strong>, открывайте новый <strong>2D Core</strong> проект и поехали!
                  </p>
                </div>
              </section>

              {/* ЭТАП 1 */}
              <section id="stage1" className="mb-14 scroll-mt-8">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl">🔵</span>
                  <h2 className="text-2xl font-bold text-[#25344F]">Этап 1. Создание объектов</h2>
                </div>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Только примитивы, без скриптов. Путь в меню прописан полностью — делай по строчкам.
                </p>

                <div className="space-y-6">
                  {/* 1.1 Игрок */}
                  <div className="bg-[#D8B993]/20 border border-[#D8B993] rounded-lg p-5">
                    <h3 className="text-lg font-semibold mb-3 text-[#25344F] flex items-center gap-2">
                      <span className="bg-[#622024] text-white text-xs font-bold px-2 py-1 rounded">1.1</span>
                      Игрок — кружок
                    </h3>
                    <ol className="space-y-2 text-[#4A3728] text-sm leading-relaxed">
                      <li><strong>1.</strong> <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">GameObject → 2D Object → Sprites → Circle</code></li>
                      <li><strong>2.</strong> В Hierarchy переименуй объект в <strong className="text-[#622024]">Player</strong></li>
                      <li><strong>3.</strong> Inspector → Transform → Scale: <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">X=0.8, Y=0.8, Z=1</code></li>
                      <li><strong>4.</strong> Inspector → Add Component → <strong className="text-[#622024]">Rigidbody 2D</strong></li>
                      <li><strong>5.</strong> Раскрой Constraints → поставь галочку <strong className="text-[#622024]">Freeze Rotation Z</strong></li>
                      <li><strong>6.</strong> Gravity Scale = <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">3</code></li>
                      <li><strong>7.</strong> Inspector → Add Component → <strong className="text-[#622024]">Circle Collider 2D</strong></li>
                      <li><strong>8.</strong> Галочка Is Trigger — <strong className="text-[#622024]">НЕ ставить</strong></li>
                      <li><strong>9.</strong> Transform → Position: <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">X=0, Y=0, Z=0</code></li>
                    </ol>
                  </div>

                  {/* 1.2 Платформа */}
                  <div className="bg-[#D8B993]/20 border border-[#D8B993] rounded-lg p-5">
                    <h3 className="text-lg font-semibold mb-3 text-[#25344F] flex items-center gap-2">
                      <span className="bg-[#622024] text-white text-xs font-bold px-2 py-1 rounded">1.2</span>
                      Платформа — полоска (создаём префаб)
                    </h3>
                    <ol className="space-y-2 text-[#4A3728] text-sm leading-relaxed">
                      <li><strong>1.</strong> <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">GameObject → 2D Object → Sprites → Square</code></li>
                      <li><strong>2.</strong> Переименуй в <strong className="text-[#622024]">Platform</strong></li>
                      <li><strong>3.</strong> Transform → Scale: <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">X=2, Y=0.3, Z=1</code></li>
                      <li><strong>4.</strong> Add Component → <strong className="text-[#622024]">Box Collider 2D</strong></li>
                      <li><strong>5.</strong> Галочка Is Trigger — <strong className="text-[#622024]">НЕ ставить</strong></li>
                    </ol>
                    <div className="bg-[#622024]/10 border border-[#622024]/30 rounded-lg p-3 mt-4">
                      <p className="text-sm text-[#622024]">
                        <strong>⚠ Важно:</strong> На платформе <strong>НЕТ</strong> Rigidbody2D — иначе она упадёт!
                      </p>
                    </div>
                    <p className="text-[#4A3728] text-sm mt-4 mb-2"><strong>Создание префаба:</strong></p>
                    <ol className="space-y-2 text-[#4A3728] text-sm leading-relaxed">
                      <li><strong>6.</strong> Перетащи Platform из Hierarchy в папку Assets (окно Project)</li>
                      <li><strong>7.</strong> Удали Platform из Hierarchy (префаб останется в Project)</li>
                    </ol>
                  </div>

                  {/* 1.3 Спавнер */}
                  <div className="bg-[#D8B993]/20 border border-[#D8B993] rounded-lg p-5">
                    <h3 className="text-lg font-semibold mb-3 text-[#25344F] flex items-center gap-2">
                      <span className="bg-[#622024] text-white text-xs font-bold px-2 py-1 rounded">1.3</span>
                      Спавнер — пустой объект
                    </h3>
                    <ol className="space-y-2 text-[#4A3728] text-sm leading-relaxed">
                      <li><strong>1.</strong> <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">GameObject → Create Empty</code></li>
                      <li><strong>2.</strong> Переименуй в <strong className="text-[#622024]">Spawner</strong></li>
                      <li><strong>3.</strong> Transform → Position: <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">X=0, Y=0, Z=0</code></li>
                    </ol>
                  </div>

                  {/* 1.4 Стартовая платформа */}
                  <div className="bg-[#D8B993]/20 border border-[#D8B993] rounded-lg p-5">
                    <h3 className="text-lg font-semibold mb-3 text-[#25344F] flex items-center gap-2">
                      <span className="bg-[#622024] text-white text-xs font-bold px-2 py-1 rounded">1.4</span>
                      Стартовая платформа на сцене
                    </h3>
                    <ol className="space-y-2 text-[#4A3728] text-sm leading-relaxed">
                      <li><strong>1.</strong> Перетащи префаб Platform из Project на сцену</li>
                      <li><strong>2.</strong> Transform → Position: <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">X=0, Y=-1, Z=0</code> (прямо под игроком)</li>
                    </ol>
                  </div>
                </div>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-5 mt-6 border border-[#677B91]/30">
                  <p className="text-sm font-mono leading-relaxed">
                    <span className="text-[#D8B993]"> После этапа 1 в Hierarchy должно быть:</span><br />
                    Main Camera, Global Light 2D, Player, Spawner, Platform
                  </p>
                </div>
              </section>

              {/* ЭТАП 2 */}
              <section id="stage2" className="mb-14 scroll-mt-8">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl"></span>
                  <h2 className="text-2xl font-bold text-[#25344F]">Этап 2. Написание всех скриптов</h2>
                </div>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Создай папку: в окне Project → ПКМ по папке Assets → Create → Folder → назови <strong className="text-[#622024]">Scripts</strong>. Внутри ПКМ → Create → C# Script, четыре раза, с именами точно как ниже (регистр важен).
                </p>

                {/* 2.1 PlayerController */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-3 text-[#25344F] flex items-center gap-2">
                    <span className="bg-[#622024] text-white text-xs font-bold px-2 py-1 rounded">2.1</span>
                    PlayerController.cs
                  </h3>
                  <p className="text-[#4A3728] text-sm mb-3">Управляет движением игрока, прыжками и телепортацией между краями экрана.</p>
                  <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-5 overflow-x-auto border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`using UnityEngine;

public class PlayerController : MonoBehaviour
{
    public float moveSpeed = 6f;
    public float jumpForce = 12f;
    private Rigidbody2D rb;
    private float jumpCooldown = 0f;

    void Start()
    {
        rb = GetComponent<Rigidbody2D>();
    }

    void Update()
    {
        if (jumpCooldown > 0) jumpCooldown -= Time.deltaTime;

        float moveInput = 0;
        if (Input.touchCount > 0)
        {
            Touch touch = Input.GetTouch(0);
            moveInput = (touch.position.x < Screen.width / 2) ? -1 : 1;
        }
        else
        {
            moveInput = Input.GetAxis("Horizontal");
        }

        rb.velocity = new Vector2(moveInput * moveSpeed, rb.velocity.y);

        if (transform.position.x > 5f)
            transform.position = new Vector2(-5f, transform.position.y);
        if (transform.position.x < -5f)
            transform.position = new Vector2(5f, transform.position.y);
    }

    void OnCollisionEnter2D(Collision2D collision)
    {
        if (jumpCooldown > 0) return;
        if (!collision.gameObject.CompareTag("Platform")) return;

        float platformTop = collision.transform.position.y + 0.15f;
        if (transform.position.y > platformTop)
        {
            rb.velocity = new Vector2(rb.velocity.x, jumpForce);
            jumpCooldown = 0.2f;
        }
    }
}`}</pre>
                  </div>
                </div>

                {/* 2.2 PlatformDestroyer */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-3 text-[#25344F] flex items-center gap-2">
                    <span className="bg-[#622024] text-white text-xs font-bold px-2 py-1 rounded">2.2</span>
                    PlatformDestroyer.cs
                  </h3>
                  <p className="text-[#4A3728] text-sm mb-3">Удаляет платформы, которые ушли далеко вниз — экономит память.</p>
                  <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-5 overflow-x-auto border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`using UnityEngine;

public class PlatformDestroyer : MonoBehaviour
{
    void Update()
    {
        if (transform.position.y < Camera.main.transform.position.y - 8f)
            Destroy(gameObject);
    }
}`}</pre>
                  </div>
                </div>

                {/* 2.3 PlatformSpawner */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-3 text-[#25344F] flex items-center gap-2">
                    <span className="bg-[#622024] text-white text-xs font-bold px-2 py-1 rounded">2.3</span>
                    PlatformSpawner.cs
                  </h3>
                  <p className="text-[#4A3728] text-sm mb-3">Спавнит новые платформы выше по мере подъёма игрока.</p>
                  <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-5 overflow-x-auto border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`using UnityEngine;

public class PlatformSpawner : MonoBehaviour
{
    public GameObject platformPrefab;
    public float startY = 0f;
    public float minGap = 1.2f;
    public float maxGap = 2.0f;
    public float spawnAheadDistance = 8f;
    private float nextSpawnY;

    void Start() { nextSpawnY = startY; }

    void Update()
    {
        GameObject player = GameObject.Find("Player");
        if (player == null) return;
        if (player.transform.position.y > nextSpawnY - spawnAheadDistance)
            SpawnPlatform();
    }

    void SpawnPlatform()
    {
        float randomX = Random.Range(-4f, 4f);
        Instantiate(platformPrefab, new Vector3(randomX, nextSpawnY, 0), Quaternion.identity);
        nextSpawnY += Random.Range(minGap, maxGap);
    }
}`}</pre>
                  </div>
                </div>

                {/* 2.4 GameManager */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-3 text-[#25344F] flex items-center gap-2">
                    <span className="bg-[#622024] text-white text-xs font-bold px-2 py-1 rounded">2.4</span>
                    GameManager.cs
                  </h3>
                  <p className="text-[#4A3728] text-sm mb-3">Камера следит за игроком, обрабатывает Game Over и перезапуск сцены.</p>
                  <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-5 overflow-x-auto border border-[#677B91]/30">
<pre className="text-sm font-mono leading-relaxed">{`using UnityEngine;
using UnityEngine.SceneManagement;

public class GameManager : MonoBehaviour
{
    public Transform player;
    public float cameraFollowSpeed = 5f;
    private bool isGameOver = false;
    private float highestY;

    void Start()
    {
        transform.position = new Vector3(0, player.position.y - 3f, -10);
        highestY = transform.position.y;
    }

    void Update()
    {
        if (isGameOver)
        {
            if (Input.anyKeyDown || Input.GetMouseButtonDown(0) || Input.touchCount > 0)
                RestartGame();
            return;
        }

        float targetY = player.position.y - 2f;
        if (targetY > highestY) highestY = targetY;

        float newY = Mathf.Lerp(transform.position.y, highestY, cameraFollowSpeed * Time.deltaTime);
        transform.position = new Vector3(0, newY, -10);

        if (player.position.y < transform.position.y - 6f)
            GameOver();
    }

    void GameOver()
    {
        isGameOver = true;
        Time.timeScale = 0;
    }

    void RestartGame()
    {
        Time.timeScale = 1;
        SceneManager.LoadScene(0);
    }
}`}</pre>
                  </div>
                </div>
              </section>

              {/* ЭТАП 3 */}
              <section id="stage3" className="mb-14 scroll-mt-8">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl"></span>
                  <h2 className="text-2xl font-bold text-[#25344F]">Этап 3. Привязка скриптов и настройка</h2>
                </div>

                {/* 3.1 Тег Platform */}
                <div className="bg-[#D8B993]/20 border border-[#D8B993] rounded-lg p-5 mb-6">
                  <h3 className="text-lg font-semibold mb-3 text-[#25344F] flex items-center gap-2">
                    <span className="bg-[#622024] text-white text-xs font-bold px-2 py-1 rounded">3.1</span>
                    Тег Platform (делаем ОДИН раз)
                  </h3>
                  <ol className="space-y-2 text-[#4A3728] text-sm leading-relaxed">
                    <li><strong>1.</strong> Выдели префаб Platform в Project</li>
                    <li><strong>2.</strong> В Inspector вверху поле Tag → <strong className="text-[#622024]">Add Tag...</strong></li>
                    <li><strong>3.</strong> В окне Tags and Layers нажми <strong className="text-[#622024]">+</strong> → впиши <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">Platform</code> → сохрани</li>
                    <li><strong>4.</strong> Вернись к префабу, в поле Tag выбери <strong className="text-[#622024]">Platform</strong></li>
                  </ol>
                </div>

                {/* 3.2 Таблица привязки */}
                <h3 className="text-lg font-semibold mb-3 text-[#25344F] flex items-center gap-2">
                  <span className="bg-[#622024] text-white text-xs font-bold px-2 py-1 rounded">3.2</span>
                  Таблица «что на что вешаем»
                </h3>
                <div className="overflow-x-auto mb-6">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-[#25344F] text-[#FFEEE0]">
                        <th className="border border-[#677B91]/30 px-4 py-3 text-left">Куда (объект)</th>
                        <th className="border border-[#677B91]/30 px-4 py-3 text-left">Что перетащить</th>
                        <th className="border border-[#677B91]/30 px-4 py-3 text-left">Что настроить</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-[#D8B993]/20">
                        <td className="border border-[#D8B993] px-4 py-3 font-semibold text-[#25344F]">Player</td>
                        <td className="border border-[#D8B993] px-4 py-3 text-[#4A3728]">скрипт PlayerController</td>
                        <td className="border border-[#D8B993] px-4 py-3 text-[#6F4D38]">—</td>
                      </tr>
                      <tr className="bg-[#FFEEE0]">
                        <td className="border border-[#D8B993] px-4 py-3 font-semibold text-[#25344F]">Префаб Platform</td>
                        <td className="border border-[#D8B993] px-4 py-3 text-[#4A3728]">скрипт PlatformDestroyer</td>
                        <td className="border border-[#D8B993] px-4 py-3 text-[#6F4D38]">—</td>
                      </tr>
                      <tr className="bg-[#D8B993]/20">
                        <td className="border border-[#D8B993] px-4 py-3 font-semibold text-[#25344F]">Spawner</td>
                        <td className="border border-[#D8B993] px-4 py-3 text-[#4A3728]">скрипт PlatformSpawner</td>
                        <td className="border border-[#D8B993] px-4 py-3 text-[#6F4D38]">поле Platform Prefab ← префаб Platform</td>
                      </tr>
                      <tr className="bg-[#FFEEE0]">
                        <td className="border border-[#D8B993] px-4 py-3 font-semibold text-[#25344F]">Main Camera</td>
                        <td className="border border-[#D8B993] px-4 py-3 text-[#4A3728]">скрипт GameManager</td>
                        <td className="border border-[#D8B993] px-4 py-3 text-[#6F4D38]">поле Player ← объект Player</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* 3.3 Проверка камеры */}
                <div className="bg-[#D8B993]/20 border border-[#D8B993] rounded-lg p-5 mb-6">
                  <h3 className="text-lg font-semibold mb-3 text-[#25344F] flex items-center gap-2">
                    <span className="bg-[#622024] text-white text-xs font-bold px-2 py-1 rounded">3.3</span>
                    Проверка камеры
                  </h3>
                  <p className="text-[#4A3728] text-sm leading-relaxed">
                    Выдели Main Camera → Transform → Position: <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">X=0, Y=0, Z=-10</code>
                  </p>
                </div>

                {/* 3.4 Build Settings */}
                <div className="bg-[#D8B993]/20 border border-[#D8B993] rounded-lg p-5">
                  <h3 className="text-lg font-semibold mb-3 text-[#25344F] flex items-center gap-2">
                    <span className="bg-[#622024] text-white text-xs font-bold px-2 py-1 rounded">3.4</span>
                    Сцена в Build Settings
                  </h3>
                  <div className="bg-[#622024]/10 border border-[#622024]/30 rounded-lg p-3 mb-3">
                    <p className="text-sm text-[#622024]">
                      <strong> Без этого не будет перезапуска!</strong>
                    </p>
                  </div>
                  <ol className="space-y-2 text-[#4A3728] text-sm leading-relaxed">
                    <li><strong>1.</strong> <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">File → Build Settings</code></li>
                    <li><strong>2.</strong> Нажми <strong className="text-[#622024]">Add Open Scenes</strong> — сцена SampleScene должна появиться в списке под индексом 0</li>
                    <li><strong>3.</strong> Закрой окно</li>
                  </ol>
                </div>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-5 mt-6 border border-[#677B91]/30">
                  <p className="text-sm leading-relaxed">
                    <span className="text-[#D8B993] font-semibold">🎮 Нажми Play!</span><br />
                    Шарик должен прыгать по платформам, камера — следить за ним. Если шарик упал — нажми любую кнопку, сцена перезапустится.
                  </p>
                </div>
              </section>

              {/* Сборка на телефон */}
              <section id="build" className="mb-14 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">📱 Как выпустить игру на телефон?</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Чтобы собрать <strong className="text-[#622024]">.apk</strong> для Android:
                </p>
                <ol className="space-y-3 text-[#4A3728] leading-relaxed">
                  <li className="flex gap-3">
                    <span className="text-[#622024] font-bold shrink-0">1.</span>
                    <span>Зайди в <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">File → Build Settings</code></span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#622024] font-bold shrink-0">2.</span>
                    <span>Выбери платформу <strong className="text-[#622024]">Android</strong></span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#622024] font-bold shrink-0">3.</span>
                    <span>Нажми <strong className="text-[#622024]">Switch Platform</strong> (подожди пару минут)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#622024] font-bold shrink-0">4.</span>
                    <span>Нажми <strong className="text-[#622024]">Build</strong> и выбери папку для сохранения</span>
                  </li>
                </ol>
                <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-4 mt-6">
                  <p className="text-sm text-[#4A3728]">
                    <strong className="text-[#622024]">💡 Готово!</strong> Игра готова к установке на телефон. Перекинь .apk на устройство и запусти.
                  </p>
                </div>
              </section>
{/* Видео с результатом */}
<section id="video" className="mb-14 scroll-mt-8">
  <h2 className="text-2xl font-bold mb-6 text-[#25344F]">🎮 Посмотри, что получится в итоге</h2>
  <p className="text-[#4A3728] leading-relaxed mb-6">
    Вот как будет выглядеть и работать твоя игра после выполнения всех этапов. Шарик прыгает, камера следит, платформы спавнятся — всё как в Doodle Jump!
  </p>
  <div className="aspect-video rounded-lg overflow-hidden border border-[#D8B993] bg-[#25344F]">
    <iframe
      src="https://www.youtube.com/embed/ТВОЙ_ID_ВИДЕО"
      title="Геймплей 2D-платформера"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      className="w-full h-full"
    />
  </div>
</section>
              {/* Мини-тест */}
              <section id="quiz" className="mb-14 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]">🧠 Мини-тест</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Проверь, как усвоил материал. Выбери ответ — сразу увидишь результат.
                </p>

                <div className="space-y-6">
                  {quizData.map((q, qIndex) => (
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

              {/* Заключение */}
              <section id="conclusion" className="mb-12 scroll-mt-8">
                <h2 className="text-2xl font-bold mb-6 text-[#25344F]"> Заключение</h2>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Поздравляю! Вы только что создали свою первую полноценную игру с нуля. 
                </p>
                <p className="text-[#4A3728] leading-relaxed mb-6">
                  Давайте посмотрим, какие важные навыки вы освоили за этот урок:
                </p>
                <div className="space-y-4 mb-8">
                  <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-4 flex gap-4">
                    <span className="text-2xl shrink-0"></span>
                    <div>
                      <h4 className="font-semibold text-[#25344F] mb-1">Работа с физикой</h4>
                      <p className="text-sm text-[#4A3728]">Настроили Rigidbody2D и коллайдеры, чтобы шарик реалистично падал и корректно отскакивал от поверхностей.</p>
                    </div>
                  </div>
                  <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-4 flex gap-4">
                    <span className="text-2xl shrink-0"></span>
                    <div>
                      <h4 className="font-semibold text-[#25344F] mb-1">Система префабов</h4>
                      <p className="text-sm text-[#4A3728]">Поняли, как создавать переиспользуемые объекты (платформы), чтобы спавнить их бесконечно и не нагружать память.</p>
                    </div>
                  </div>
                  <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-4 flex gap-4">
                    <span className="text-2xl shrink-0"></span>
                    <div>
                      <h4 className="font-semibold text-[#25344F] mb-1">Основы C#</h4>
                      <p className="text-sm text-[#4A3728]">Написали логику движения, проверки столкновений и плавного слежения камеры.</p>
                    </div>
                  </div>
                  <div className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-4 flex gap-4">
                    <span className="text-2xl shrink-0"></span>
                    <div>
                      <h4 className="font-semibold text-[#25344F] mb-1">Управление состоянием игры</h4>
                      <p className="text-sm text-[#4A3728]">Реализовали экран проигрыша (Game Over) и полный перезапуск сцены.</p>
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-4 text-[#25344F]">Что добавить дальше?</h3>
                <p className="text-[#4A3728] leading-relaxed mb-4">
                  Если вам захочется усложнить проект и прокачать свои навыки, попробуйте внедрить свои фишки:
                </p>
                <ul className="space-y-3 text-[#4A3728] leading-relaxed mb-8">
                  <li className="flex gap-3">
                    <span className="text-[#622024] font-bold shrink-0"></span>
                    <span><strong className="text-[#622024]">Счетчик высоты:</strong> Добавьте UI-текст, который будет считать пройденные метры.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#622024] font-bold shrink-0"></span>
                    <span><strong className="text-[#622024]">Звуковые эффекты:</strong> Повесьте компонент AudioSource на игрока и добавьте звук прыжка.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#622024] font-bold shrink-0"></span>
                    <span><strong className="text-[#622024]">Разные типы платформ:</strong> Сделайте платформы, которые ломаются после одного прыжка, или платформы, которые двигаются влево-вправо.</span>
                  </li>
                </ul>

                <div className="bg-[#25344F] text-[#FFEEE0] rounded-lg p-6 border border-[#677B91]/30">
                  <p className="text-center leading-relaxed">
                    <span className="text-2xl"></span><br />
                    <strong className="text-[#D8B993]">Сохраните свой проект</strong>, поделитесь результатом с друзьями и переходите к следующему уроку. Удачи в геймдеве!
                  </p>
                </div>
              </section>

              {/* Навигация */}
              <nav className="flex justify-between pt-8 border-t border-[#D8B993]">
                <Link href="/unity/1" className="text-sm font-medium text-[#6F4D38] hover:text-[#25344F] transition-colors">
                  &larr; Предыдущий: Интерфейс Unity
                </Link>
                <Link href="/unity/3" className="text-sm font-medium text-[#622024] hover:text-[#6F4D38] transition-colors">
                  Следующий: Transform &rarr;
                </Link>
              </nav>
            </article>

            {/* Памятка справа */}
            <aside className="hidden xl:block w-72 shrink-0">
              <div className="sticky top-8">
                <div className="text-xs uppercase tracking-wider text-[#677B91] mb-3">Подсказки</div>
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