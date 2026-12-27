'use client';

import React, { useEffect, useMemo } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import AITutorPanel from '@/components/AITutorPanel';
import { useStore } from '@/store/useStore';
import {
  BADGE_CATALOG,
  COURSE_CATALOG,
  generateLearningPath,
  generateWeaknessReport,
  type CourseCode,
} from '@/lib/scienceverseData';
import {
  Compass,
  Activity,
  Cpu,
  Award,
  Sparkles,
  Target,
  ChevronRight,
  RotateCcw,
  CheckCircle2,
  Lock,
  BookMarked,
  Zap,
  TrendingUp,
} from 'lucide-react';

const MODULE_CARDS: Array<{
  code: CourseCode;
  href: string;
  icon: any;
  accent: string;
  iconBg: string;
}> = [
  {
    code: 'cell-explorer',
    href: '/cell-explorer',
    icon: Compass,
    accent: 'text-emerald-700',
    iconBg: 'bg-emerald-50 border-emerald-100',
  },
  {
    code: 'physics-lab',
    href: '/physics-lab',
    icon: Activity,
    accent: 'text-sky-700',
    iconBg: 'bg-sky-50 border-sky-100',
  },
  {
    code: 'ds-visualizer',
    href: '/ds-visualizer',
    icon: Cpu,
    accent: 'text-indigo-700',
    iconBg: 'bg-indigo-50 border-indigo-100',
  },
];

export default function DashboardPage() {
  const {
    hydrated,
    hydrate,
    level,
    xp,
    streak,
    unlockedBadgeCodes,
    quizAttempts,
    resetProgress,
  } = useStore();

  useEffect(() => {
    if (!hydrated) hydrate();
  }, [hydrated, hydrate]);

  const xpTarget = level * 500;
  const xpPercent = Math.min(100, Math.round((xp / xpTarget) * 100));

  const avgScore = useMemo(() => {
    if (quizAttempts.length === 0) return 0;
    const sum = quizAttempts.reduce(
      (acc, att) => acc + (att.total > 0 ? (att.score / att.total) * 100 : 0),
      0
    );
    return Math.round(sum / quizAttempts.length);
  }, [quizAttempts]);

  const learningPath = useMemo(
    () => generateLearningPath(level, xp, unlockedBadgeCodes),
    [level, xp, unlockedBadgeCodes]
  );

  const weaknessReport = useMemo(
    () => generateWeaknessReport(quizAttempts),
    [quizAttempts]
  );

  const handleReset = () => {
    if (window.confirm('Reset all local quiz scores, XP, and badges for a fresh demo?')) {
      resetProgress();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 pb-14">
      <Header />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-8">
        {/* Top Summary */}
        <section className="academic-card p-6 sm:p-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="space-y-2 flex-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Student Progress Dashboard
            </div>
            <h1 className="font-space font-bold text-2xl sm:text-3xl text-slate-900">
              Learning Overview
            </h1>
            <p className="text-sm text-slate-600 max-w-xl">
              Your quiz attempts, XP, level progression, and badges are stored locally in your browser — no account or server required.
            </p>
            <div className="pt-2 max-w-md space-y-1">
              <div className="flex justify-between text-xs font-medium text-slate-600">
                <span>Level {level} Progress</span>
                <span className="font-mono text-slate-900">
                  {xp} / {xpTarget} XP ({xpPercent}%)
                </span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all duration-500"
                  style={{ width: `${xpPercent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-center min-w-[92px]">
              <div className="text-[11px] text-slate-500 font-medium">Quizzes</div>
              <div className="text-xl font-space font-bold text-slate-900">
                {quizAttempts.length}
              </div>
            </div>
            <div className="px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-center min-w-[92px]">
              <div className="text-[11px] text-slate-500 font-medium">Avg Score</div>
              <div className="text-xl font-space font-bold text-emerald-700">
                {avgScore}%
              </div>
            </div>
            <div className="px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-center min-w-[92px]">
              <div className="text-[11px] text-slate-500 font-medium">Streak</div>
              <div className="text-xl font-space font-bold text-amber-600">
                {streak}d
              </div>
            </div>
            <button
              onClick={handleReset}
              className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-600 flex items-center gap-1.5 cursor-pointer"
              title="Reset local demo progress"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Demo
            </button>
          </div>
        </section>

        {/* Modules Quick Access */}
        <section className="space-y-4">
          <h2 className="font-space font-bold text-lg text-slate-900">
            Learning Modules
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {MODULE_CARDS.map((card) => {
              const meta = COURSE_CATALOG[card.code];
              const Icon = card.icon;
              const attemptsForModule = quizAttempts.filter(
                (a) => a.course_code === card.code
              );
              const bestScore = attemptsForModule.reduce(
                (best, a) => Math.max(best, Math.round((a.score / a.total) * 100)),
                0
              );
              const passed = attemptsForModule.some((a) => a.passed);

              return (
                <Link
                  key={card.code}
                  href={card.href}
                  className="academic-card academic-card-interactive p-5 flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${card.iconBg}`}>
                        <Icon className={`w-5 h-5 ${card.accent}`} />
                      </div>
                      {attemptsForModule.length > 0 ? (
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                            passed
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-amber-50 text-amber-700 border-amber-200'
                          }`}
                        >
                          Best: {bestScore}%
                        </span>
                      ) : (
                        <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          Not attempted
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="font-space font-bold text-base text-slate-900 group-hover:text-blue-700 transition-colors">
                        {meta.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {meta.description}
                      </p>
                    </div>
                  </div>

                  <div className={`flex items-center justify-between pt-4 mt-4 border-t border-slate-100 text-xs font-semibold ${card.accent}`}>
                    <span>Open Module</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* AI Roadmap & Diagnostics */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="academic-card p-6 space-y-4">
            <h2 className="font-space font-bold text-base text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-700" />
              Personalized Study Roadmap
            </h2>
            <div className="text-sm text-slate-700 whitespace-pre-line leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-4">
              {learningPath}
            </div>
          </div>

          <div className="academic-card p-6 space-y-4">
            <h2 className="font-space font-bold text-base text-slate-900 flex items-center gap-2">
              <Target className="w-4 h-4 text-sky-700" />
              Weakness Analysis & Revision Flashcards
            </h2>
            <div className="space-y-3">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5">
                <div className="text-xs font-semibold text-amber-800 mb-1.5">
                  Focus Areas
                </div>
                <ul className="list-disc pl-4 space-y-1">
                  {weaknessReport.weaknesses.map((item, idx) => (
                    <li key={idx} className="text-xs text-slate-700">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                <div className="text-xs font-semibold text-slate-800 mb-1.5 flex items-center gap-1.5">
                  <BookMarked className="w-3.5 h-3.5 text-blue-700" />
                  Quick Revision Notes
                </div>
                <div className="text-xs text-slate-700 whitespace-pre-line leading-relaxed">
                  {weaknessReport.revision_notes}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Badges */}
        <section className="academic-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-space font-bold text-base text-slate-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-600" />
              Achievement Badges
            </h2>
            <span className="text-xs font-medium text-slate-500">
              {unlockedBadgeCodes.length} / {BADGE_CATALOG.length} unlocked
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BADGE_CATALOG.map((badge) => {
              const unlocked = unlockedBadgeCodes.includes(badge.badge_code);
              return (
                <div
                  key={badge.badge_code}
                  className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${
                    unlocked
                      ? 'bg-white border-amber-200 shadow-xs'
                      : 'bg-slate-50 border-slate-200 opacity-75'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        unlocked
                          ? 'bg-amber-50 text-amber-600 border border-amber-200'
                          : 'bg-slate-200/70 text-slate-500'
                      }`}
                    >
                      {unlocked ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        <Lock className="w-4 h-4" />
                      )}
                    </div>
                    <span className="text-[11px] font-mono font-semibold text-blue-700 flex items-center gap-0.5">
                      <Zap className="w-3 h-3" />+{badge.xp_reward}
                    </span>
                  </div>
                  <div>
                    <div className="font-space font-semibold text-sm text-slate-900">
                      {badge.name}
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-snug">
                      {badge.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quiz History */}
        {quizAttempts.length > 0 && (
          <section className="academic-card p-6 space-y-4">
            <h2 className="font-space font-bold text-base text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-700" />
              Recent Quiz History
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider">
                    <th className="py-2.5 pr-4 font-semibold">Module</th>
                    <th className="py-2.5 pr-4 font-semibold">Score</th>
                    <th className="py-2.5 pr-4 font-semibold">Status</th>
                    <th className="py-2.5 pr-4 font-semibold">XP Earned</th>
                    <th className="py-2.5 font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {quizAttempts.map((att) => (
                    <tr key={att.id} className="text-slate-700">
                      <td className="py-3 pr-4 font-medium text-slate-900">
                        {att.course_title}
                      </td>
                      <td className="py-3 pr-4 font-mono">
                        {att.score}/{att.total} ({Math.round((att.score / att.total) * 100)}%)
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                            att.passed
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-rose-50 text-rose-700 border-rose-200'
                          }`}
                        >
                          {att.passed ? 'Passed' : 'Review'}
                        </span>
                      </td>
                      <td className="py-3 pr-4 font-mono text-blue-700">
                        +{att.xp_gained} XP
                      </td>
                      <td className="py-3 text-slate-500">
                        {new Date(att.attempted_at).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      <AITutorPanel />
    </div>
  );
}
