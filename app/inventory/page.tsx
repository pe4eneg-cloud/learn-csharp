import Link from 'next/link';
import MobileMenu from '@/components/MobileMenu';

const toc = [
  { id: 'base', label: 'Базовые компоненты' },
  { id: 'graphics', label: 'Графика и камера' },
  { id: 'audio', label: 'Звук' },
  { id: 'ui', label: 'Интерфейс (UI)' },
  { id: 'logic', label: 'Логика и поведение' },
];

const cheatSheet = [
  { key: 'Transform', desc: 'есть у каждого объекта' },
  { key: 'Rigidbody', desc: 'включает гравитацию' },
  { key: 'Collider', desc: 'делает столкновения' },
  { key: 'Camera', desc: 'глаза игры' },
  { key: 'Light', desc: 'без него будет темно' },
  { key: 'Audio Source', desc: 'издаёт звук' },
  { key: 'Canvas', desc: 'коробка для UI' },
];

const groups = [
  {
    id: 'base',
    title: 'Базовые компоненты',
    subtitle: 'С этого начинается любой объект в сцене.',
    items: [
      { name: 'Transform', icon: '📐', what: 'Позиция, поворот и масштаб объекта.', where: 'Добавляется автоматически', example: 'Куб в координатах (0, 1, 0) лежит на полу.' },
      { name: 'Rigidbody', icon: '🌍', what: 'Заставляет объект подчиняться физике.', where: 'Add Component → Rigidbody', example: 'Без него мяч не упадёт — будет висеть в воздухе.' },
      { name: 'Collider', icon: '🧱', what: 'Задаёт форму для столкновений.', where: 'Add Component → Box/Sphere/Mesh Collider', example: 'Стена, о которую персонаж не проходит насквозь.' },
      { name: 'Mesh Renderer', icon: '🎨', what: 'Рисует 3D-модель на экране.', where: 'У 3D-объектов по умолчанию', example: 'Без него модель есть, но её не видно.' },
      { name: 'Mesh Filter', icon: '🔷', what: 'Хранит ссылку на 3D-модель.', where: 'У 3D-объектов по умолчанию', example: 'Выбираешь модель куба, сферы или свою.' },
    ],
  },
  {
    id: 'graphics',
    title: 'Графика и камера',
    subtitle: 'Всё, что игрок видит на экране.',
    items: [
      { name: 'Camera', icon: '🎥', what: 'То, как сцена выглядит для игрока.', where: 'Создаётся в новой сцене', example: 'Вид от первого лица или от третьего.' },
      { name: 'Light', icon: '💡', what: 'Освещает сцену.', where: 'GameObject → Light', example: 'Без света всё чёрное, даже если объекты есть.' },
      { name: 'Particle System', icon: '✨', what: 'Частицы: искры, дым, дождь.', where: 'GameObject → Effects → Particle System', example: 'Пламя факела или взрыв при попадании.' },
      { name: 'Line Renderer', icon: '📏', what: 'Рисует линии между точками.', where: 'Add Component → Line Renderer', example: 'Молния, лазерный прицел, верёвка.' },
      { name: 'Sprite Renderer', icon: '🖼️', what: 'Рисует 2D-картинку.', where: 'У 2D-объектов по умолчанию', example: 'Спрайт персонажа в 2D-игре.' },
    ],
  },
  {
    id: 'audio',
    title: 'Звук',
    subtitle: 'Озвучка сцены и объектов.',
    items: [
      { name: 'Audio Source', icon: '🔊', what: 'Издаёт звук из этого объекта.', where: 'Add Component → Audio Source', example: 'Шаги, выстрел, фоновая музыка.' },
      { name: 'Audio Listener', icon: '👂', what: 'Уши игры — слышит все источники.', where: 'Обычно на камере', example: 'Без него ты ничего не услышишь.' },
    ],
  },
  {
    id: 'ui',
    title: 'Интерфейс (UI)',
    subtitle: 'Кнопки, текст, полоски здоровья.',
    items: [
      { name: 'Canvas', icon: '🖥️', what: 'Коробка, внутри которой живёт весь UI.', where: 'GameObject → UI → Canvas', example: 'Всё меню и HUD лежит на Canvas.' },
      { name: 'Button', icon: '🔘', what: 'Кнопка, реагирует на клик.', where: 'Canvas → Button', example: 'Кнопка "Начать игру".' },
      { name: 'Text (TMP)', icon: '🔤', what: 'Текст на экране.', where: 'Canvas → Text - TextMeshPro', example: 'Надпись "Score: 100".' },
      { name: 'Image', icon: '🏞️', what: 'Картинка в интерфейсе.', where: 'Canvas → Image', example: 'Иконка предмета, фон панели.' },
      { name: 'Slider', icon: '🎚️', what: 'Ползунок / полоска.', where: 'Canvas → Slider', example: 'Полоска здоровья или громкости.' },
      { name: 'Scroll Rect', icon: '📜', what: 'Прокручиваемая область.', where: 'Canvas → Scroll View', example: 'Инвентарь со списком предметов.' },
    ],
  },
  {
    id: 'logic',
    title: 'Логика и поведение',
    subtitle: 'Делаем объекты живыми.',
    items: [
      { name: 'Script (MonoBehaviour)', icon: '⚙️', what: 'Твой C#-код на объекте.', where: 'Создать скрипт → перетащить', example: 'Скрипт движения персонажа.' },
      { name: 'Animator', icon: '🕺', what: 'Проигрывает анимации.', where: 'Add Component → Animator', example: 'Бег, прыжок, атака персонажа.' },
      { name: 'Nav Mesh Agent', icon: '🧭', what: 'Автопоиск пути для NPC.', where: 'Add Component → Nav Mesh Agent', example: 'Враг сам идёт к игроку.' },
    ],
  },
];

export default function InventoryPage() {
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
            <Link href="/unity" className="text-sm px-3 py-2 rounded-md text-[#D8B993]/80 hover:bg-[#25344F] hover:text-white transition-colors">
               Введение в Unity
            </Link>
            <Link href="/inventory" className="text-sm px-3 py-2 rounded-md bg-[#677B91] text-white font-medium">
               Инвентарь Unity
            </Link>
          </nav>

          <div className="text-xs uppercase tracking-wider text-[#677B91] mb-3">Категории</div>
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

          <Link href="/" className="mt-auto text-sm text-[#677B91] hover:text-white transition-colors">
            &larr; На главную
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
                <div className="text-sm font-mono text-[#677B91] mb-3">Справочник</div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-[#25344F]">🎒 Инвентарь Unity</h1>
                <p className="text-lg text-[#6F4D38] leading-relaxed">
                  Все компоненты, с которыми ты работаешь в редакторе. Заглядывай сюда, когда
                  забыл, за что отвечает тот или элемент в <code className="px-1.5 py-0.5 bg-[#D8B993]/40 rounded text-sm font-mono text-[#622024]">Add Component</code>.
                </p>
              </header>

              {groups.map((group) => (
                <section key={group.id} id={group.id} className="mb-14 scroll-mt-8">
                  <h2 className="text-2xl font-bold mb-2 text-[#25344F]">{group.title}</h2>
                  <p className="text-[#6F4D38] mb-6">{group.subtitle}</p>

                  <div className="grid md:grid-cols-2 gap-4">
                    {group.items.map((c) => (
                      <div
                        key={c.name}
                        className="bg-[#D8B993]/30 border border-[#D8B993] rounded-lg p-5 flex flex-col gap-2"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{c.icon}</span>
                          <h3 className="text-lg font-semibold text-[#25344F]">{c.name}</h3>
                        </div>
                        <p className="text-[#4A3728] text-sm leading-relaxed">{c.what}</p>
                        <p className="text-xs text-[#677B91] font-mono">{c.where}</p>
                        <p className="text-sm text-[#622024] leading-relaxed mt-1">
                          <span className="font-semibold">Пример:</span> {c.example}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              ))}

              <nav className="flex justify-between pt-8 border-t border-[#D8B993]">
                <Link href="/unity" className="text-sm font-medium text-[#6F4D38] hover:text-[#25344F] transition-colors">
                  &larr; Введение в Unity
                </Link>
                <Link href="/lessons" className="text-sm font-medium text-[#622024] hover:text-[#6F4D38] transition-colors">
                  Основы C# &rarr;
                </Link>
              </nav>
            </article>

            {/* Памятка справа */}
            <aside className="hidden xl:block w-72 shrink-0">
              <div className="sticky top-8">
                <div className="text-xs uppercase tracking-wider text-[#677B91] mb-3">Быстрые подсказки</div>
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