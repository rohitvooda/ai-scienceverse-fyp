'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '@/store/useStore';
import {
  Atom,
  BarChart2,
  Compass,
  Activity,
  Cpu,
  Award,
  Home,
  Zap,
} from 'lucide-react';

const navItems = [
  { name: 'Overview', path: '/', icon: Home },
  { name: 'Cell Explorer', path: '/cell-explorer', icon: Compass },
  { name: 'Physics Lab', path: '/physics-lab', icon: Activity },
  { name: 'DS Visualizer', path: '/ds-visualizer', icon: Cpu },
  { name: 'Dashboard', path: '/dashboard', icon: BarChart2 },
];

export default function Header() {
  const pathname = usePathname();
  const { hydrated, hydrate, level, xp, unlockedBadgeCodes } = useStore();

  useEffect(() => {
    if (!hydrated) {
      hydrate();
    }
  }, [hydrated, hydrate]);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs group-hover:bg-blue-700 transition-colors">
            <Atom className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <div className="font-space font-bold text-base tracking-tight text-slate-900">
              AI ScienceVerse
            </div>
            <div className="text-[11px] font-medium text-slate-500">
              Final Year Project
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Local Progress Pill */}
        <Link
          href="/dashboard"
          className="flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors text-xs font-medium text-slate-700 shrink-0"
          title="View learning progress"
        >
          <span className="flex items-center gap-1 text-slate-900 font-semibold">
            <Award className="w-3.5 h-3.5 text-amber-600" />
            Lvl {hydrated ? level : 1}
          </span>
          <span className="h-3.5 w-px bg-slate-200" />
          <span className="flex items-center gap-1 font-mono text-blue-700">
            <Zap className="w-3.5 h-3.5" />
            {hydrated ? xp : 100} XP
          </span>
          <span className="hidden sm:inline h-3.5 w-px bg-slate-200" />
          <span className="hidden sm:inline text-slate-500">
            {hydrated ? unlockedBadgeCodes.length : 1} badges
          </span>
        </Link>
      </div>

      {/* Mobile Nav */}
      <div className="lg:hidden border-t border-slate-100 bg-white overflow-x-auto">
        <nav className="flex items-center gap-1 px-4 py-2 min-w-max">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
