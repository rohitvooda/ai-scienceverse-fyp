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
import { RotateCcw, Check, Lock } from 'lucide-react';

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
  const xpPct = Math.min(100, Math.round((xp / xpTarget) * 100));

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

  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] pb-16">
      <Header />

      <main className="flex-1 w-full max-w-6xl mx-auto px-5 md:px-8 py-10 space-y-10">
        {/* Masthead */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 pb-6 rule-b">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#6b7280]">
              Local Notebook Record
            </div>
            <h1 className="font-serif-display text-3xl sm:text-4xl text-[#111827]">
              Progress &amp; Diagnostics
            </h1>
            <p className="text-sm text-[#4b5563]">
              Quiz scores, XP, and badges are saved locally in your browser.
            </p>
          </div>
          <button
            onClick={() => {
              if (window.confirm('Reset local quiz scores, XP, and badges?')) {
                resetProgress();
              }
            }}
            className="px-3.5 py-2 text-xs font-mono-tech bg-white border border-[#d1d5db] hover:border-[#111827] rounded-lg flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Data
          </button>
        </div>

        {/* Summary Strip */}
        <section className="sheet p-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="font-mono-tech text-[10px] uppercase text-[#6b7280]">Current Level</div>
            <div className="font-serif-display text-3xl text-[#111827] mt-1">Level {level}</div>
            <div className="mt-2 space-y-1">
              <div className="h-1.5 w-full bg-[#e5e7eb] overflow-hidden">
                <div className="h-full bg-[#111827]" style={{ width: `${xpPct}%` }} />
              </div>
              <div className="font-mono-tech text-[10px] text-[#6b7280]">
                {xp} / {xpTarget} XP
              </div>
            </div>
          </div>

          <div className="border-l border-[#e5e7eb] pl-6">
            <div className="font-mono-tech text-[10px] uppercase text-[#6b7280]">Quizzes Taken</div>
            <div className="font-serif-display text-3xl text-[#111827] mt-1">{quizAttempts.length}</div>
            <div className="font-mono-tech text-[10px] text-[#6b7280] mt-2">Across 3 labs</div>
          </div>

          <div className="border-l-0 lg:border-l border-[#e5e7eb] lg:pl-6">
            <div className="font-mono-tech text-[10px] uppercase text-[#6b7280]">Average Score</div>
            <div className="font-serif-display text-3xl text-[#15803d] mt-1">{avgScore}%</div>
            <div className="font-mono-tech text-[10px] text-[#6b7280] mt-2">Pass threshold 60%</div>
          </div>

          <div className="border-l border-[#e5e7eb] pl-6">
            <div className="font-mono-tech text-[10px] uppercase text-[#6b7280]">Active Streak</div>
            <div className="font-serif-display text-3xl text-[#111827] mt-1">{streak}d</div>
            <div className="font-mono-tech text-[10px] text-[#6b7280] mt-2">
              {unlockedBadgeCodes.length} / {BADGE_CATALOG.length} badges
            </div>
          </div>
        </section>

        {/* Roadmap & Diagnostics */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="sheet p-6 space-y-4">
            <h2 className="font-serif-display text-xl text-[#111827] rule-b border-[#e5e7eb] pb-3">
              Recommended Study Sequence
            </h2>
            <div className="text-sm text-[#374151] whitespace-pre-line leading-relaxed">
              {learningPath}
            </div>
            <div className="pt-2 flex flex-wrap gap-2">
              {(['cell-explorer', 'physics-lab', 'ds-visualizer'] as CourseCode[]).map((code) => (
                <Link
                  key={code}
                  href={`/${code}`}
                  className="px-3 py-1.5 text-xs font-mono-tech bg-[#f9fafb] border border-[#e5e7eb] hover:border-[#111827] rounded-lg text-[#111827]"
                >
                  {COURSE_CATALOG[code].shortTitle} →
                </Link>
              ))}
            </div>
          </div>

          <div className="sheet p-6 space-y-4">
            <h2 className="font-serif-display text-xl text-[#111827] rule-b border-[#e5e7eb] pb-3">
              Weakness Analysis &amp; Revision Notes
            </h2>
            <div className="border-l-2 border-[#dc2626] pl-4 py-1 space-y-1">
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#dc2626]">
                Focus Areas
              </div>
              <ul className="list-disc pl-4 space-y-1 text-xs text-[#374151]">
                {weaknessReport.weaknesses.map((w, idx) => (
                  <li key={idx}>{w}</li>
                ))}
              </ul>
            </div>
            <div className="sheet-subtle p-4 text-xs text-[#374151] whitespace-pre-line leading-relaxed">
              {weaknessReport.revision_notes}
            </div>
          </div>
        </section>

        {/* Badges */}
        <section className="sheet p-6 sm:p-8 space-y-4">
          <div className="flex items-baseline justify-between rule-b border-[#e5e7eb] pb-3">
            <h2 className="font-serif-display text-xl text-[#111827]">Achievement Record</h2>
            <span className="font-mono-tech text-[11px] text-[#6b7280]">
              {unlockedBadgeCodes.length} / {BADGE_CATALOG.length} earned
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BADGE_CATALOG.map((b) => {
              const unlocked = unlockedBadgeCodes.includes(b.badge_code);
              return (
                <div
                  key={b.badge_code}
                  className={`p-4 rounded-lg border space-y-2 ${
                    unlocked
                      ? 'bg-white border-[#111827]'
                      : 'bg-[#f9fafb] border-[#e5e7eb] opacity-70'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono-tech text-[10px]">
                    <span className="flex items-center gap-1 text-[#111827] font-medium">
                      {unlocked ? (
                        <Check className="w-3.5 h-3.5 text-[#15803d]" />
                      ) : (
                        <Lock className="w-3 h-3 text-[#6b7280]" />
                      )}
                      {unlocked ? 'EARNED' : 'LOCKED'}
                    </span>
                    <span className="text-[#111827]">+{b.xp_reward} XP</span>
                  </div>
                  <div className="font-serif-display text-base text-[#111827]">{b.name}</div>
                  <p className="text-xs text-[#4b5563] leading-snug">{b.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quiz History */}
        {quizAttempts.length > 0 && (
          <section className="sheet p-6 sm:p-8 space-y-4">
            <h2 className="font-serif-display text-xl text-[#111827] rule-b border-[#e5e7eb] pb-3">
              Quiz Attempt Log
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="font-mono-tech text-[10px] uppercase text-[#6b7280] rule-b border-[#e5e7eb]">
                    <th className="py-2 pr-4">Module</th>
                    <th className="py-2 pr-4">Score</th>
                    <th className="py-2 pr-4">Outcome</th>
                    <th className="py-2 pr-4">XP</th>
                    <th className="py-2">Recorded</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e7eb] text-[#1f2937]">
                  {quizAttempts.map((a) => (
                    <tr key={a.id}>
                      <td className="py-2.5 pr-4 font-medium">{a.course_title}</td>
                      <td className="py-2.5 pr-4 font-mono-tech">
                        {a.score}/{a.total} ({Math.round((a.score / a.total) * 100)}%)
                      </td>
                      <td className="py-2.5 pr-4 font-mono-tech text-[11px]">
                        <span className={a.passed ? 'text-[#15803d]' : 'text-[#dc2626]'}>
                          {a.passed ? 'Passed' : 'Review'}
                        </span>
                      </td>
                      <td className="py-2.5 pr-4 font-mono-tech text-[#111827]">+{a.xp_gained}</td>
                      <td className="py-2.5 text-[#6b7280]">
                        {new Date(a.attempted_at).toLocaleString()}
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
