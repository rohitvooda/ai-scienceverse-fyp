'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import AITutorPanel from '@/components/AITutorPanel';
import { FLASHCARDS, FORMULA_SHEET } from '@/lib/scienceverseData';
import { RotateCcw, Play, Pause, Shuffle, Check } from 'lucide-react';

type SubjectFilter = 'All' | 'Biology' | 'Physics' | 'Computer Science';

export default function StudyHubPage() {
  // Flashcards state
  const [filter, setFilter] = useState<SubjectFilter>('All');
  const [deck, setDeck] = useState(FLASHCARDS);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [mastered, setMastered] = useState<string[]>([]);

  // Pomodoro Timer state
  const [timerMode, setTimerMode] = useState<'focus' | 'break'>('focus');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const filtered =
      filter === 'All' ? FLASHCARDS : FLASHCARDS.filter((c) => c.subject === filter);
    setDeck(filtered);
    setCardIdx(0);
    setFlipped(false);
    setShowHint(false);
  }, [filter]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const activeCard = deck[cardIdx] || deck[0];

  const handleShuffle = () => {
    const copy = [...deck];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setDeck(copy);
    setCardIdx(0);
    setFlipped(false);
    setShowHint(false);
  };

  const toggleMastered = () => {
    if (!activeCard) return;
    setMastered((prev) =>
      prev.includes(activeCard.id)
        ? prev.filter((id) => id !== activeCard.id)
        : [...prev, activeCard.id]
    );
  };

  const switchTimerMode = (mode: 'focus' | 'break') => {
    setRunning(false);
    setTimerMode(mode);
    setSecondsLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] pb-16">
      <Header />

      <main className="flex-1 w-full max-w-6xl mx-auto px-5 md:px-8 py-10 space-y-12">
        {/* Heading */}
        <div className="pb-6 rule-b space-y-1.5">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#6b7280]">
            Companion Reference
          </div>
          <h1 className="font-serif-display text-3xl sm:text-4xl text-[#111827]">
            Study Hub, Flashcards &amp; Formulas
          </h1>
          <p className="text-sm text-[#4b5563]">
            Active recall deck, quick formula sheet, and a minimalist session timer for focused revision.
          </p>
        </div>

        {/* Flashcards + Timer Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Flashcard Deck */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {(['All', 'Biology', 'Physics', 'Computer Science'] as SubjectFilter[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => setFilter(s)}
                    className={`px-3 py-1.5 text-xs rounded-lg border cursor-pointer transition-colors ${
                      filter === s
                        ? 'bg-[#111827] text-white border-[#111827]'
                        : 'bg-white text-[#4b5563] border-[#e5e7eb] hover:border-[#111827]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button
                onClick={handleShuffle}
                className="px-3 py-1.5 text-xs font-mono-tech bg-white border border-[#d1d5db] hover:border-[#111827] rounded-lg flex items-center gap-1.5 cursor-pointer"
              >
                <Shuffle className="w-3 h-3" /> Shuffle
              </button>
            </div>

            {activeCard && (
              <div
                onClick={() => setFlipped((f) => !f)}
                className="sheet min-h-[260px] p-8 sm:p-10 flex flex-col justify-between cursor-pointer hover:border-[#111827] transition-colors select-none"
              >
                <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#6b7280]">
                  <span className="uppercase">{activeCard.subject}</span>
                  <span>
                    {flipped ? 'ANSWER' : 'QUESTION'} · {cardIdx + 1} / {deck.length}
                  </span>
                </div>

                <div className="py-6">
                  <p
                    className={`leading-snug ${
                      flipped
                        ? 'text-base sm:text-lg text-[#1f2937]'
                        : 'font-serif-display text-2xl sm:text-[28px] text-[#111827]'
                    }`}
                  >
                    {flipped ? activeCard.back : activeCard.front}
                  </p>
                  {!flipped && showHint && (
                    <p className="mt-4 font-mono-tech text-xs text-[#2563eb]">
                      Hint: {activeCard.hint}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between rule-t border-[#e5e7eb] pt-3 text-xs text-[#6b7280]">
                  <span>Click card to flip</span>
                  {mastered.includes(activeCard.id) && (
                    <span className="font-mono-tech text-[#15803d] font-medium flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Mastered
                    </span>
                  )}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setCardIdx((i) => (i - 1 + deck.length) % deck.length);
                    setFlipped(false);
                    setShowHint(false);
                  }}
                  className="px-4 py-2 text-xs font-medium bg-white border border-[#d1d5db] hover:bg-[#f9fafb] rounded-lg cursor-pointer"
                >
                  ← Previous
                </button>
                <button
                  onClick={() => {
                    setCardIdx((i) => (i + 1) % deck.length);
                    setFlipped(false);
                    setShowHint(false);
                  }}
                  className="px-4 py-2 text-xs font-medium bg-[#111827] hover:bg-[#1f2937] text-white rounded-lg cursor-pointer"
                >
                  Next Card →
                </button>
              </div>

              <div className="flex gap-2">
                {!flipped && (
                  <button
                    onClick={() => setShowHint((h) => !h)}
                    className="px-3 py-2 text-xs font-mono-tech bg-white border border-[#e5e7eb] hover:border-[#111827] rounded-lg cursor-pointer"
                  >
                    {showHint ? 'Hide Hint' : 'Show Hint'}
                  </button>
                )}
                <button
                  onClick={toggleMastered}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border cursor-pointer ${
                    activeCard && mastered.includes(activeCard.id)
                      ? 'bg-[#15803d] text-white border-[#15803d]'
                      : 'bg-white text-[#15803d] border-[#15803d] hover:bg-[#f0fdf4]'
                  }`}
                >
                  {activeCard && mastered.includes(activeCard.id) ? 'Mastered' : 'Mark Mastered'}
                </button>
              </div>
            </div>
          </div>

          {/* Pomodoro Focus Timer */}
          <div className="lg:col-span-4 sheet p-6 space-y-5">
            <div className="flex items-baseline justify-between rule-b border-[#e5e7eb] pb-3">
              <h2 className="font-serif-display text-xl text-[#111827]">Focus Timer</h2>
              <span className="font-mono-tech text-[10px] uppercase text-[#6b7280]">
                Pomodoro
              </span>
            </div>

            <div className="flex border border-[#d1d5db] rounded-lg overflow-hidden text-xs">
              <button
                onClick={() => switchTimerMode('focus')}
                className={`flex-1 py-2 cursor-pointer ${
                  timerMode === 'focus' ? 'bg-[#111827] text-white font-medium' : 'bg-white text-[#4b5563]'
                }`}
              >
                25 min Study
              </button>
              <button
                onClick={() => switchTimerMode('break')}
                className={`flex-1 py-2 cursor-pointer ${
                  timerMode === 'break' ? 'bg-[#111827] text-white font-medium' : 'bg-white text-[#4b5563]'
                }`}
              >
                5 min Break
              </button>
            </div>

            <div className="text-center py-6 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg">
              <div className="font-mono-tech text-5xl font-semibold tracking-tight text-[#111827]">
                {mins}:{secs}
              </div>
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#6b7280] mt-2">
                {secondsLeft === 0 ? 'Session Complete' : timerMode === 'focus' ? 'Deep Focus' : 'Short Break'}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setRunning((r) => !r)}
                className="flex-1 py-2.5 text-xs font-medium bg-[#111827] hover:bg-[#1f2937] text-white rounded-lg flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {running ? 'Pause' : 'Start Timer'}
              </button>
              <button
                onClick={() => switchTimerMode(timerMode)}
                className="px-3.5 py-2.5 text-xs bg-white border border-[#d1d5db] hover:bg-[#ffffff] rounded-lg cursor-pointer"
                title="Reset timer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="rule-t border-[#e5e7eb] pt-3 flex justify-between text-xs text-[#4b5563]">
              <span>Deck progress</span>
              <span className="font-mono-tech font-medium text-[#111827]">
                {mastered.length} / {FLASHCARDS.length} mastered
              </span>
            </div>
          </div>
        </section>

        {/* Formula & Equation Reference Sheet */}
        <section className="sheet p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 rule-b border-[#e5e7eb] pb-3">
            <h2 className="font-serif-display text-2xl text-[#111827]">
              STEM Equation &amp; Reference Sheet
            </h2>
            <span className="font-mono-tech text-[11px] text-[#6b7280]">
              Quick Exam Revision
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="font-mono-tech text-[11px] uppercase tracking-wider text-[#6b7280] rule-b border-[#e5e7eb]">
                  <th className="py-2.5 pr-4 font-medium">Subject</th>
                  <th className="py-2.5 pr-4 font-medium">Concept</th>
                  <th className="py-2.5 pr-4 font-medium">Expression</th>
                  <th className="py-2.5 font-medium">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e7eb] text-[#1f2937]">
                {FORMULA_SHEET.map((f) => (
                  <tr key={f.name} className="hover:bg-[#f9fafb]">
                    <td className="py-3 pr-4 font-mono-tech text-[11px] text-[#6b7280] whitespace-nowrap">
                      {f.subject}
                    </td>
                    <td className="py-3 pr-4 font-medium text-[#111827] whitespace-nowrap">
                      {f.name}
                    </td>
                    <td className="py-3 pr-4 whitespace-nowrap">
                      <code className="font-mono-tech text-xs bg-[#ffffff] border border-[#e5e7eb] px-2 py-0.5 rounded-lg text-[#111827]">
                        {f.expression}
                      </code>
                    </td>
                    <td className="py-3 text-[#4b5563]">{f.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <AITutorPanel />
    </div>
  );
}
