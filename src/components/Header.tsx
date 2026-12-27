'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '@/store/useStore';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Biology', path: '/cell-explorer' },
  { name: 'Physics', path: '/physics-lab' },
  { name: 'CS Lab', path: '/ds-visualizer' },
  { name: 'Study', path: '/study-hub' },
  { name: 'Progress', path: '/dashboard' },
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
    <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="font-bold text-lg tracking-tight text-gray-900 shrink-0">
          AI ScienceVerse
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/dashboard"
          className="text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full shrink-0 transition-colors"
        >
          Lvl {hydrated ? level : 1} · {hydrated ? xp : 100} XP
        </Link>
      </div>

      {/* Mobile Nav */}
      <div className="md:hidden border-t border-gray-100 bg-white overflow-x-auto">
        <nav className="flex items-center gap-1 px-4 py-2 min-w-max">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
                  isActive ? 'bg-gray-900 text-white' : 'text-gray-600'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
