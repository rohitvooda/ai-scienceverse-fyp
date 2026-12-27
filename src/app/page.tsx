'use client';

import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import AITutorPanel from '@/components/AITutorPanel';
import {
  Compass,
  Activity,
  Cpu,
  ArrowRight,
  BookOpen,
  Sparkles,
  BarChart3,
  Volume2,
  CheckCircle2,
  GraduationCap,
} from 'lucide-react';

const modules = [
  {
    code: 'Module 01',
    title: 'Biology Cell Explorer',
    href: '/cell-explorer',
    icon: Compass,
    accent: 'text-emerald-700',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    iconBg: 'bg-emerald-50 border-emerald-100',
    description:
      'Rotate and inspect an interactive 3D eukaryotic cell model with click-to-learn organelles, simplified AI explanations, voice narration, and a 5-question quiz.',
    highlights: [
      '3D WebGL viewer with 2D fallback',
      'Nucleus, Mitochondria, Ribosomes, Golgi, ER & Membrane',
      'Text-to-Speech read aloud support',
    ],
    cta: 'Launch Cell Explorer',
  },
  {
    code: 'Module 02',
    title: 'Physics Lab Simulator',
    href: '/physics-lab',
    icon: Activity,
    accent: 'text-sky-700',
    badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
    iconBg: 'bg-sky-50 border-sky-100',
    description:
      'Run interactive mechanics simulations for projectile motion, pendulums, and free fall. Tune real-time parameters and inspect altitude, distance, and velocity curves.',
    highlights: [
      'Velocity, mass, angle & gravity sliders',
      'Live Recharts kinematics plot',
      'Contextual Physics Tutor explanations',
    ],
    cta: 'Open Physics Lab',
  },
  {
    code: 'Module 03',
    title: 'DS & Algorithm Visualizer',
    href: '/ds-visualizer',
    icon: Cpu,
    accent: 'text-indigo-700',
    badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    iconBg: 'bg-indigo-50 border-indigo-100',
    description:
      'Step through insertion, deletion, and search animations across core linear and hierarchical computer science data structures with complexity breakdowns.',
    highlights: [
      'Arrays, Stacks, Queues, Linked Lists & BST',
      'Animated search & branch traversal paths',
      'Built-in Big-O operation analysis',
    ],
    cta: 'Start DS Visualizer',
  },
];

const capabilities = [
  {
    icon: Sparkles,
    title: 'Built-In AI Study Tutor',
    description: 'Topic-aware explanations, “Explain like I’m 10” mode, and instant Q&A running client-side.',
  },
  {
    icon: Volume2,
    title: 'Voice Accessibility',
    description: 'Browser Text-to-Speech narration and Speech-to-Text voice input for hands-free study.',
  },
  {
    icon: BarChart3,
    title: 'Progress & Diagnostics',
    description: 'Automatic quiz scoring, XP/level tracking, badges, and weak-area flashcards saved locally.',
  },
  {
    icon: BookOpen,
    title: 'Zero-Setup Static Delivery',
    description: 'No login or sign-up wall — open directly and explore every simulation instantly.',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-14 space-y-14">
        {/* Hero */}
        <section className="academic-card p-8 md:p-12 bg-white relative overflow-hidden">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold">
              <GraduationCap className="w-3.5 h-3.5" />
              Final Year Project • Interactive STEM Platform
            </div>

            <h1 className="font-space font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-slate-900 leading-[1.15]">
              AI ScienceVerse
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              An interactive, static web platform that makes core concepts in{' '}
              <span className="font-medium text-slate-900">Biology</span>,{' '}
              <span className="font-medium text-slate-900">Physics</span>, and{' '}
              <span className="font-medium text-slate-900">Computer Science</span>{' '}
              visual, practical, and easy to understand — directly in the browser with no account required.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/cell-explorer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-sm font-semibold transition-colors shadow-xs"
              >
                Explore 3D Cell Lab
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-sm font-semibold transition-colors"
              >
                View Learning Dashboard
              </Link>
            </div>
          </div>

          {/* Subtle clean academic grid accent */}
          <div className="hidden lg:grid grid-cols-2 gap-3 absolute right-10 top-1/2 -translate-y-1/2 w-64">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
              <div className="text-2xl font-space font-bold text-slate-900">3</div>
              <div className="text-xs text-slate-500 mt-0.5">Interactive STEM Labs</div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
              <div className="text-2xl font-space font-bold text-slate-900">15</div>
              <div className="text-xs text-slate-500 mt-0.5">Quiz Challenges</div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
              <div className="text-2xl font-space font-bold text-slate-900">3D</div>
              <div className="text-xs text-slate-500 mt-0.5">WebGL Cell Model</div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
              <div className="text-2xl font-space font-bold text-slate-900">0</div>
              <div className="text-xs text-slate-500 mt-0.5">Sign-In Required</div>
            </div>
          </div>
        </section>

        {/* Learning Modules */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-space font-bold text-2xl text-slate-900">
                Interactive Learning Modules
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Select any laboratory below to begin experimenting immediately.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {modules.map((mod) => {
              const Icon = mod.icon;
              return (
                <Link
                  key={mod.href}
                  href={mod.href}
                  className="academic-card academic-card-interactive p-6 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center ${mod.iconBg}`}
                      >
                        <Icon className={`w-5 h-5 ${mod.accent}`} />
                      </div>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${mod.badgeBg}`}
                      >
                        {mod.code}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-space font-bold text-lg text-slate-900 group-hover:text-blue-700 transition-colors">
                        {mod.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        {mod.description}
                      </p>
                    </div>

                    <ul className="space-y-1.5 pt-1">
                      {mod.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-slate-600"
                        >
                          <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${mod.accent}`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`flex items-center justify-between pt-5 mt-5 border-t border-slate-100 text-sm font-semibold ${mod.accent}`}>
                    <span>{mod.cta}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Architecture & Features */}
        <section className="space-y-5">
          <div>
            <h2 className="font-space font-bold text-xl text-slate-900">
              Platform Capabilities
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Designed as a lightweight, self-contained academic demonstration.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <div key={cap.title} className="academic-card p-5 space-y-2.5">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-space font-semibold text-sm text-slate-900">
                    {cap.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p className="font-medium text-slate-700">
            AI ScienceVerse — Final Year Project
          </p>
          <p>
            Static Next.js Edition • Progress is saved locally in your browser
          </p>
        </div>
      </footer>

      <AITutorPanel />
    </div>
  );
}
