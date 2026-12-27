'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import AITutorPanel from '@/components/AITutorPanel';
import { useStore } from '@/store/useStore';
import { FORMULA_SHEET, FLASHCARDS, type CourseCode } from '@/lib/scienceverseData';
import { ArrowUpRight } from 'lucide-react';

const syllabus: Array<{
  num: string;
  code: CourseCode;
  subject: string;
  title: string;
  href: string;
  accent: string;
  summary: string;
  topics: string;
}> = [
  {
    num: '01',
    code: 'cell-explorer',
    subject: 'Biology',
    title: 'Cell Explorer (Animal & Plant)',
    href: '/cell-explorer',
    accent: 'text-[#265947]',
    summary:
      'Interactive 3D eukaryotic cell model with toggleable Animal and Plant modes, clickable organelles, audio narration, comparison matrix, and a 5-question quiz.',
    topics: 'Nucleus · Mitochondria · Chloroplast · Cell Wall · ER · Golgi',
  },
  {
    num: '02',
    code: 'physics-lab',
    subject: 'Physics',
    title: 'Classical Mechanics Lab',
    href: '/physics-lab',
    accent: 'text-[#234e70]',
    summary:
      'Run projectile motion, pendulum, and free-fall simulations with live parameter equations, Earth/Moon/Jupiter presets, kinematics plots, and run snapshots.',
    topics: 'Projectile Range · Pendulum Period · Free Fall · Velocity Plots',
  },
  {
    num: '03',
    code: 'ds-visualizer',
    subject: 'Computer Science',
    title: 'Data Structures & Trees',
    href: '/ds-visualizer',
    accent: 'text-[#5c3d2e]',
    summary:
      'Step through insertion, deletion, search, and BST traversals (In-Order, Pre-Order, Post-Order) with balanced vs. skewed presets and Big-O tables.',
    topics: 'Array · Stack · Queue · Linked List · Binary Search Tree',
  },
];

export default function HomePage() {
  const { hydrated, hydrate, quizAttempts, unlockedBadgeCodes } = useStore();

  useEffect(() => {
    if (!hydrated) hydrate();
  }, [hydrated, hydrate]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f4ef]">
      <Header />

      <main className="flex-1 w-full max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16 space-y-16">
        {/* Editorial Masthead Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 rule-b items-end">
          <div className="lg:col-span-8 space-y-5">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#71717a]">
              Final Year Project · Interactive Edition
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl md:text-[56px] leading-[1.08] tracking-tight text-[#18181b]">
              An interactive lab notebook for Biology, Physics &amp; Computer Science.
            </h1>
            <p className="text-base text-[#4a4a50] leading-relaxed max-w-xl">
              Explore core scientific concepts directly in the browser through working simulations, visual algorithm traces, flashcards, and quick diagnostics — with no account required.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/cell-explorer"
                className="px-5 py-2.5 bg-[#1b365d] hover:bg-[#132744] text-white text-sm font-medium rounded-sm transition-colors"
              >
                Start Lab 01
              </Link>
              <Link
                href="/study-hub"
                className="px-5 py-2.5 bg-white hover:bg-[#eeebe4] text-[#18181b] border border-[#c7c2b6] text-sm font-medium rounded-sm transition-colors"
              >
                Flashcards &amp; Formulas
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 border-l-0 lg:border-l border-[#d8d4ca] lg:pl-8 space-y-4">
            <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#71717a]">
              Contents
            </div>
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between rule-b border-[#e7e4dc] pb-2">
                <dt className="text-[#4a4a50]">Interactive Labs</dt>
                <dd className="font-mono-tech font-medium text-[#18181b]">03</dd>
              </div>
              <div className="flex justify-between rule-b border-[#e7e4dc] pb-2">
                <dt className="text-[#4a4a50]">Study Flashcards</dt>
                <dd className="font-mono-tech font-medium text-[#18181b]">{FLASHCARDS.length}</dd>
              </div>
              <div className="flex justify-between rule-b border-[#e7e4dc] pb-2">
                <dt className="text-[#4a4a50]">Reference Equations</dt>
                <dd className="font-mono-tech font-medium text-[#18181b]">0{FORMULA_SHEET.length}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#4a4a50]">Your Badges</dt>
                <dd className="font-mono-tech font-medium text-[#1b365d]">
                  {hydrated ? unlockedBadgeCodes.length : 1} / 4
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Numbered Module Syllabus */}
        <section className="space-y-2">
          <div className="flex items-baseline justify-between pb-4 rule-b">
            <h2 className="font-serif-display text-2xl sm:text-3xl text-[#18181b]">
              Laboratory Index
            </h2>
            <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#71717a]">
              Select a module to begin
            </span>
          </div>

          <div className="divide-y divide-[#d8d4ca]">
            {syllabus.map((mod) => {
              const attempts = quizAttempts.filter((a) => a.course_code === mod.code);
              const best = attempts.reduce(
                (m, a) => Math.max(m, Math.round((a.score / a.total) * 100)),
                0
              );

              return (
                <Link
                  key={mod.code}
                  href={mod.href}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 py-7 group hover:bg-[#efece5]/60 transition-colors -mx-3 px-3 rounded-sm"
                >
                  <div className="md:col-span-2 flex md:flex-col justify-between md:justify-start gap-1">
                    <span className="font-mono-tech text-xs font-medium text-[#71717a]">
                      LAB {mod.num}
                    </span>
                    <span className={`font-mono-tech text-[11px] uppercase tracking-wider font-semibold ${mod.accent}`}>
                      {mod.subject}
                    </span>
                  </div>

                  <div className="md:col-span-7 space-y-2">
                    <h3 className="font-serif-display text-2xl text-[#18181b] group-hover:text-[#1b365d] transition-colors flex items-center gap-2">
                      {mod.title}
                      <ArrowUpRight className="w-4 h-4 text-[#71717a] group-hover:text-[#1b365d] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </h3>
                    <p className="text-sm text-[#4a4a50] leading-relaxed max-w-2xl">
                      {mod.summary}
                    </p>
                    <p className="font-mono-tech text-[11px] text-[#71717a] pt-1">
                      {mod.topics}
                    </p>
                  </div>

                  <div className="md:col-span-3 flex md:flex-col md:items-end justify-between text-xs">
                    {attempts.length > 0 ? (
                      <span className="font-mono-tech text-[#265947] font-medium">
                        Best quiz: {best}%
                      </span>
                    ) : (
                      <span className="font-mono-tech text-[#71717a]">Not quizzed yet</span>
                    )}
                    <span className="text-[#1b365d] font-medium group-hover:underline underline-offset-4">
                      Open laboratory →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Reference & Study Tools Preview */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
          <div className="lg:col-span-7 sheet p-6 sm:p-8 space-y-5">
            <div className="flex items-baseline justify-between rule-b border-[#e7e4dc] pb-3">
              <h2 className="font-serif-display text-xl text-[#18181b]">
                Selected Equations
              </h2>
              <Link
                href="/study-hub"
                className="font-mono-tech text-[11px] text-[#1b365d] hover:underline underline-offset-4"
              >
                Full reference →
              </Link>
            </div>
            <div className="divide-y divide-[#e7e4dc]">
              {FORMULA_SHEET.slice(0, 4).map((f) => (
                <div
                  key={f.name}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-sm font-medium text-[#18181b]">{f.name}</div>
                    <div className="text-xs text-[#71717a]">{f.subject}</div>
                  </div>
                  <code className="font-mono-tech text-xs bg-[#f6f4ef] border border-[#e7e4dc] px-2.5 py-1 rounded-sm text-[#1b365d] shrink-0">
                    {f.expression}
                  </code>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 sheet p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#71717a]">
                Companion Tools
              </div>
              <h2 className="font-serif-display text-xl text-[#18181b]">
                Study Hub &amp; Progress Tracker
              </h2>
              <p className="text-sm text-[#4a4a50] leading-relaxed">
                Practice with flip-style flashcards across all three subjects, keep a focused Pomodoro study timer running beside your lab notes, and review quiz diagnostics saved locally in your browser.
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <Link
                href="/study-hub"
                className="flex items-center justify-between px-4 py-3 border border-[#d8d4ca] rounded-sm bg-[#faf9f5] hover:bg-[#eeebe4] text-sm font-medium text-[#18181b] transition-colors"
              >
                <span>Open Study Hub (Flashcards &amp; Timer)</span>
                <span className="font-mono-tech text-xs text-[#71717a]">→</span>
              </Link>
              <Link
                href="/dashboard"
                className="flex items-center justify-between px-4 py-3 border border-[#d8d4ca] rounded-sm bg-[#faf9f5] hover:bg-[#eeebe4] text-sm font-medium text-[#18181b] transition-colors"
              >
                <span>View Progress &amp; Quiz Diagnostics</span>
                <span className="font-mono-tech text-xs text-[#71717a]">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="rule-t bg-[#faf9f5]">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-6 flex flex-col sm:flex-row justify-between gap-2 text-xs text-[#71717a]">
          <span>AI ScienceVerse — Final Year Project</span>
          <span className="font-mono-tech">Static web edition · Local browser storage</span>
        </div>
      </footer>

      <AITutorPanel />
    </div>
  );
}
