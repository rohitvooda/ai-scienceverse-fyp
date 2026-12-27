'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '@/store/useStore';

const navItems = [
  { name: 'Overview', path: '/' },
  { name: 'Cell Lab', path: '/cell-explorer' },
  { name: 'Physics Lab', path: '/physics-lab' },
  { name: 'DS Visualizer', path: '/ds-visualizer' },
  { name: 'Study Hub', path: '/study-hub' },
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
    <header className="sticky top-0 z-40 w-full bg-[#faf9f5]/95 backdrop-blur border-b border-[#d8d4ca]">
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-14 flex items-center justify-between gap-6">
        {/* Masthead */}
        <Link href="/" className="flex items-baseline gap-2.5 shrink-0">
          <span className="font-serif-display font-semibold text-lg tracking-tight text-[#18181b]">
            AI ScienceVerse
          </span>
          <span className="hidden sm:inline font-mono-tech text-[11px] uppercase tracking-wider text-[#71717a]">
            STEM Lab
          </span>
        </Link>

        {/* Primary Nav */}
        <nav className="hidden md:flex items-center gap-5">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`text-[13px] py-4 border-b-2 transition-colors whitespace-nowrap ${
                  isActive
                    ? 'border-[#1b365d] text-[#18181b] font-semibold'
                    : 'border-transparent text-[#52525b] hover:text-[#18181b]'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Progress readout */}
        <Link
          href="/dashboard"
          className="font-mono-tech text-[11px] text-[#4a4a50] hover:text-[#1b365d] border border-[#d8d4ca] bg-white px-2.5 py-1 rounded-sm shrink-0 transition-colors"
        >
          LVL {hydrated ? level : 1} · {hydrated ? xp : 100} XP
        </Link>
      </div>

      {/* Mobile Nav */}
      <div className="md:hidden border-t border-[#e7e4dc] bg-[#faf9f5] overflow-x-auto">
        <nav className="flex items-center gap-4 px-5 py-2 min-w-max">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`text-xs whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-[#1b365d] font-semibold underline underline-offset-4'
                    : 'text-[#52525b]'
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
