'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '@/store/useStore';

const navItems = [
  { name: 'Home', path: '/', dot: null as string | null },
  { name: 'Biology', path: '/cell-explorer', dot: '#16a34a' },
  { name: 'Physics', path: '/physics-lab', dot: '#2563eb' },
  { name: 'CS Lab', path: '/ds-visualizer', dot: '#ea580c' },
  { name: 'Study', path: '/study-hub', dot: null as string | null },
  { name: 'Progress', path: '/dashboard', dot: null as string | null },
];

export default function Header() {
  const pathname = usePathname();
  const { hydrated, hydrate, level, xp } = useStore();

  useEffect(() => {
    if (!hydrated) {
      hydrate();
    }
  }, [hydrated, hydrate]);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="w-7 h-7 rounded-lg bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center tracking-tighter">
            SV
          </span>
          <span className="font-bold text-[17px] tracking-tight text-slate-900">
            AI ScienceVerse
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap flex items-center gap-2 ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {item.dot && (
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: isActive ? '#ffffff' : item.dot }}
                  />
                )}
                {item.name}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/dashboard"
          className="text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 px-3 py-1.5 rounded-full shrink-0 transition-colors font-mono-tech"
          title="View learning progress and badges"
        >
          Lvl {hydrated ? level : 1} · {hydrated ? xp : 100} XP
        </Link>
      </div>

      {/* Mobile Nav */}
      <div className="md:hidden border-t border-slate-100 bg-white overflow-x-auto">
        <nav className="flex items-center gap-1 px-4 py-2 min-w-max">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap flex items-center gap-1.5 ${
                  isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {item.dot && (
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: isActive ? '#ffffff' : item.dot }}
                  />
                )}
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
