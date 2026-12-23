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
  example?: string;
  note?: string;
}

interface MobileMenuProps {
  toc: TocItem[];
  cheatSheet: CheatItem[];
  cheatLabel?: string;
}

const CREAM = '#FFEEE0';
const CREAM_DARK = '#F0DCC8';
const INK = '#2B2118';

export default function MobileMenu({ toc, cheatSheet, cheatLabel = 'Памятка' }: MobileMenuProps) {
  const [isTocOpen, setIsTocOpen] = useState(false);
  const [isCheatOpen, setIsCheatOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = (isTocOpen || isCheatOpen) ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isTocOpen, isCheatOpen]);

  const getLabel = (item: CheatItem) => item.key || item.op || item.type || '';

  return (
    <>
      {/* Бургеры — кружки, видны только на мобильных */}
      <div className="lg:hidden fixed top-3 left-3 right-3 z-40 flex justify-between pointer-events-none">
        {/* Левый — содержание */}
        <button
          onClick={() => setIsTocOpen(true)}
          className="pointer-events-auto w-11 h-11 rounded-full flex items-center justify-center shadow-md transition-all active:scale-95"
          style={{ backgroundColor: CREAM, color: INK, border: `1px solid ${CREAM_DARK}` }}
          aria-label="Открыть содержание"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Правый — памятка */}
        <button
          onClick={() => setIsCheatOpen(true)}
          className="pointer-events-auto w-11 h-11 rounded-full flex items-center justify-center shadow-md transition-all active:scale-95"
          style={{ backgroundColor: CREAM, color: INK, border: `1px solid ${CREAM_DARK}` }}
          aria-label="Открыть памятку"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-4-7 4V5z" />
          </svg>
        </button>
      </div>

      {/* Затемнение фона */}
      {(isTocOpen || isCheatOpen) && (
        <div
          className="lg:hidden fixed inset-0 bg-black/40 z-40"
          onClick={() => { setIsTocOpen(false); setIsCheatOpen(false); }}
        />
      )}

      {/* Левая панель — содержание */}
      <div
        className={`lg:hidden fixed top-0 left-0 h-full w-72 z-50 transform transition-transform duration-300 ${
          isTocOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ backgroundColor: CREAM }}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: CREAM_DARK }}>
          <h3 className="text-sm font-semibold" style={{ color: INK }}>Содержание</h3>
          <button onClick={() => setIsTocOpen(false)} className="p-1" style={{ color: INK }}>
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
              className="text-sm px-3 py-2 rounded-md transition-colors hover:bg-white/60"
              style={{ color: INK }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Правая панель — памятка */}
      <div
        className={`lg:hidden fixed top-0 right-0 h-full w-72 z-50 transform transition-transform duration-300 ${
          isCheatOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ backgroundColor: CREAM }}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: CREAM_DARK }}>
          <h3 className="text-sm font-semibold" style={{ color: INK }}>{cheatLabel}</h3>
          <button onClick={() => setIsCheatOpen(false)} className="p-1" style={{ color: INK }}>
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
                  <code className="font-mono font-semibold text-[#622024]">{getLabel(item)}</code>
                  <span className="text-xs text-[#6F4D38]">{item.desc}</span>
                </div>
                {item.example && (
                  <code
                    className="block font-mono text-xs mt-1 px-2 py-1 rounded border"
                    style={{ color: INK, backgroundColor: 'rgba(255,255,255,0.6)', borderColor: CREAM_DARK }}
                  >
                    {item.example}
                  </code>
                )}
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
    </>
  );
}