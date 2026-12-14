'use client';

import { useState, useEffect } from 'react';

interface TocItem {
  id: string;
  label: string;
}

interface CheatItem {
  key?: string;
  op?: string;
  type?: string;
  desc: string;
  example: string;
  note?: string;
}

interface MobileMenuProps {
  toc: TocItem[];
  cheatSheet: CheatItem[];
  cheatLabel?: string;
}

export default function MobileMenu({ toc, cheatSheet, cheatLabel = 'Памятка' }: MobileMenuProps) {
  const [isTocOpen, setIsTocOpen] = useState(false);
  const [isCheatOpen, setIsCheatOpen] = useState(false);

  // Блокируем скролл body при открытом меню
  useEffect(() => {
    if (isTocOpen || isCheatOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isTocOpen, isCheatOpen]);

  const getLabel = (item: CheatItem) => item.key || item.op || item.type || '';

  return (
    <>
      {/* Бургеры — видны только на мобильных */}
      <div className="lg:hidden fixed top-4 left-4 right-4 z-40 flex justify-between pointer-events-none">
        <button
          onClick={() => setIsTocOpen(true)}
          className="pointer-events-auto p-2 rounded-md bg-white/70 dark:bg-slate-900/70 backdrop-blur border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
          aria-label="Открыть содержание"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h10M4 18h16" />
          </svg>
        </button>

        <button
          onClick={() => setIsCheatOpen(true)}
          className="pointer-events-auto p-2 rounded-md bg-white/70 dark:bg-slate-900/70 backdrop-blur border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
          aria-label="Открыть памятку"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </button>
      </div>

      {/* Overlay */}
      {(isTocOpen || isCheatOpen) && (
        <div
          className="lg:hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
          onClick={() => {
            setIsTocOpen(false);
            setIsCheatOpen(false);
          }}
        />
      )}

      {/* Левая панель — содержание */}
      <div
        className={`lg:hidden fixed top-0 left-0 h-full w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700 z-50 transform transition-transform duration-300 ${
          isTocOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Содержание</h3>
          <button
            onClick={() => setIsTocOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav className="flex flex-col gap-1 p-4 overflow-y-auto h-[calc(100%-60px)]">
          {toc.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setIsTocOpen(false)}
              className="text-sm px-3 py-2 rounded-md text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Правая панель — памятка */}
      <div
        className={`lg:hidden fixed top-0 right-0 h-full w-72 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-700 z-50 transform transition-transform duration-300 ${
          isCheatOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{cheatLabel}</h3>
          <button
            onClick={() => setIsCheatOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-4 overflow-y-auto h-[calc(100%-60px)]">
          <ul className="space-y-3">
            {cheatSheet.map((item, idx) => (
              <li key={idx} className="text-sm">
                <div className="flex items-baseline gap-2">
                  <code className="font-mono text-blue-600 dark:text-blue-400 font-semibold">
                    {getLabel(item)}
                  </code>
                  <span className="text-slate-500 dark:text-slate-400 text-xs">{item.desc}</span>
                </div>
                <code className="block font-mono text-xs text-slate-700 dark:text-slate-300 mt-1 bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded border border-slate-200 dark:border-slate-700">
                  {item.example}
                </code>
                {item.note && (
                  <div className="text-xs text-amber-700 dark:text-amber-400 mt-1 flex items-center gap-1">
                    <span>⚠</span> {item.note}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}