'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import AITutorPanel from '@/components/AITutorPanel';
import { useStore } from '@/store/useStore';
import { ArrowRight, Layers, BarChart3 } from 'lucide-react';

export default function HomePage() {
  const { hydrated, hydrate, quizAttempts, unlockedBadgeCodes } = useStore();

  useEffect(() => {
    if (!hydrated) hydrate();
  }, [hydrated, hydrate]);

  const bestFor = (code: string) => {
    const list = quizAttempts.filter((a) => a.course_code === code);
    if (list.length === 0) return null;
    return Math.max(...list.map((a) => Math.round((a.score / a.total) * 100)));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]">
      <Header />

      <main className="flex-1 w-full max-w-6xl mx-auto px-5 md:px-8 py-10 md:py-14 space-y-12">
        {/* Clean, focused intro */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2.5">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Learn Science by Doing.
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Choose an interactive lab to explore a 3D cell, simulate motion, or visualize data structures — directly in your browser.
            </p>
          </div>
          <Link
            href="/study-hub"
            className="text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-400 px-4 py-2 rounded-xl shadow-xs shrink-0 self-start sm:self-auto transition-colors"
          >
            Flashcards &amp; Timer →
          </Link>
        </section>

        {/* 3 Clear Visual Subject Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Biology */}
          <Link
            href="/cell-explorer"
            className="group rounded-2xl border border-gray-200 bg-white overflow-hidden hover:border-green-600 hover:shadow-md transition-all flex flex-col"
          >
            <div className="h-44 bg-[#eef8f2] flex items-center justify-center relative">
              <svg viewBox="0 0 220 140" className="w-48 h-32">
                <ellipse cx="110" cy="70" rx="74" ry="48" fill="#ffffff" stroke="#15803d" strokeWidth="2.5" />
                <circle cx="96" cy="68" r="22" fill="#dcfce7" stroke="#15803d" strokeWidth="2" />
                <circle cx="96" cy="68" r="8" fill="#15803d" />
                <ellipse cx="145" cy="52" rx="16" ry="8" transform="rotate(-20 145 52)" fill="#86efac" stroke="#15803d" strokeWidth="1.5" />
                <ellipse cx="138" cy="92" rx="14" ry="7" transform="rotate(15 138 92)" fill="#86efac" stroke="#15803d" strokeWidth="1.5" />
                <circle cx="56" cy="64" r="3" fill="#15803d" />
                <circle cx="64" cy="88" r="3" fill="#15803d" />
                <circle cx="122" cy="40" r="2.5" fill="#15803d" />
              </svg>
              {bestFor('cell-explorer') !== null && (
                <span className="absolute top-3 right-3 text-[11px] font-semibold bg-white text-green-700 border border-green-200 px-2.5 py-0.5 rounded-full">
                  Best {bestFor('cell-explorer')}%
                </span>
              )}
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-green-700 uppercase tracking-wide">
                  Biology
                </div>
                <h2 className="text-xl font-bold text-gray-900">Cell Explorer</h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Rotate a 3D Animal or Plant cell, click organelles, listen to explanations, and take a quiz.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-700 group-hover:gap-2.5 transition-all">
                Open Biology Lab <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>

          {/* Physics */}
          <Link
            href="/physics-lab"
            className="group rounded-2xl border border-gray-200 bg-white overflow-hidden hover:border-blue-600 hover:shadow-md transition-all flex flex-col"
          >
            <div className="h-44 bg-[#eff6ff] flex items-center justify-center relative">
              <svg viewBox="0 0 220 140" className="w-48 h-32">
                <line x1="22" y1="112" x2="198" y2="112" stroke="#93c5fd" strokeWidth="2" />
                <path
                  d="M 30 112 Q 110 10 190 112"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                  strokeDasharray="6 5"
                />
                <circle cx="30" cy="112" r="5" fill="#1e3a8a" />
                <circle cx="110" cy="61" r="8" fill="#2563eb" />
                <line x1="110" y1="61" x2="146" y2="61" stroke="#2563eb" strokeWidth="2" />
                <polygon points="146,56 154,61 146,66" fill="#2563eb" />
                <circle cx="190" cy="112" r="5" fill="#93c5fd" stroke="#2563eb" strokeWidth="1.5" />
              </svg>
              {bestFor('physics-lab') !== null && (
                <span className="absolute top-3 right-3 text-[11px] font-semibold bg-white text-blue-700 border border-blue-200 px-2.5 py-0.5 rounded-full">
                  Best {bestFor('physics-lab')}%
                </span>
              )}
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-blue-700 uppercase tracking-wide">
                  Physics
                </div>
                <h2 className="text-xl font-bold text-gray-900">Motion Lab</h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Simulate projectiles, pendulums, and free fall with sliders, live formulas, and graphs.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 group-hover:gap-2.5 transition-all">
                Open Physics Lab <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>

          {/* Computer Science */}
          <Link
            href="/ds-visualizer"
            className="group rounded-2xl border border-gray-200 bg-white overflow-hidden hover:border-orange-600 hover:shadow-md transition-all flex flex-col"
          >
            <div className="h-44 bg-[#fff7ed] flex items-center justify-center relative">
              <svg viewBox="0 0 220 140" className="w-48 h-32">
                <line x1="110" y1="32" x2="66" y2="74" stroke="#fdba74" strokeWidth="2.5" />
                <line x1="110" y1="32" x2="154" y2="74" stroke="#fdba74" strokeWidth="2.5" />
                <line x1="66" y1="74" x2="42" y2="112" stroke="#fdba74" strokeWidth="2" />
                <line x1="66" y1="74" x2="90" y2="112" stroke="#fdba74" strokeWidth="2" />
                <circle cx="110" cy="32" r="14" fill="#c2410c" />
                <text x="110" y="36" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">20</text>
                <circle cx="66" cy="74" r="13" fill="#ffffff" stroke="#c2410c" strokeWidth="2" />
                <text x="66" y="78" textAnchor="middle" fill="#111827" fontSize="10" fontWeight="600">10</text>
                <circle cx="154" cy="74" r="13" fill="#ffffff" stroke="#c2410c" strokeWidth="2" />
                <text x="154" y="78" textAnchor="middle" fill="#111827" fontSize="10" fontWeight="600">30</text>
                <circle cx="42" cy="112" r="11" fill="#ffffff" stroke="#fb923c" strokeWidth="2" />
                <text x="42" y="116" textAnchor="middle" fill="#111827" fontSize="9" fontWeight="600">5</text>
                <circle cx="90" cy="112" r="11" fill="#ffffff" stroke="#fb923c" strokeWidth="2" />
                <text x="90" y="116" textAnchor="middle" fill="#111827" fontSize="9" fontWeight="600">15</text>
              </svg>
              {bestFor('ds-visualizer') !== null && (
                <span className="absolute top-3 right-3 text-[11px] font-semibold bg-white text-orange-700 border border-orange-200 px-2.5 py-0.5 rounded-full">
                  Best {bestFor('ds-visualizer')}%
                </span>
              )}
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-orange-700 uppercase tracking-wide">
                  Computer Science
                </div>
                <h2 className="text-xl font-bold text-gray-900">Data Structures</h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Visualize Arrays, Stacks, Queues, Linked Lists, and BST traversals step by step.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 group-hover:gap-2.5 transition-all">
                Open CS Lab <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </section>

        {/* Simple Secondary Tools Row */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          <Link
            href="/study-hub"
            className="flex items-center justify-between gap-4 p-5 rounded-xl bg-white border border-gray-200 hover:border-gray-400 shadow-xs transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-800 shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Flashcards, Formulas &amp; Timer</h3>
                <p className="text-sm text-gray-600">12 flip cards, key equations, and a 25-min study timer.</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-500 shrink-0" />
          </Link>

          <Link
            href="/dashboard"
            className="flex items-center justify-between gap-4 p-5 rounded-xl bg-white border border-gray-200 hover:border-gray-400 shadow-xs transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-800 shrink-0">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Your Progress</h3>
                <p className="text-sm text-gray-600">
                  {hydrated ? quizAttempts.length : 0} quizzes taken · {hydrated ? unlockedBadgeCodes.length : 1} of 4 badges earned.
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-500 shrink-0" />
          </Link>
        </section>
      </main>

      <footer className="border-t border-gray-100 py-6 text-center text-xs text-gray-500">
        AI ScienceVerse — Final Year Project
      </footer>

      <AITutorPanel />
    </div>
  );
}
