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
    <div className="min-h-screen flex flex-col bg-[#f6f4ef] pb-16">
      <Header />

      <main className="flex-1 w-full max-w-6xl mx-auto px-5 md:px-8 py-10 space-y-12">
        {/* Heading */}
        <div className="pb-6 rule-b space-y-1.5">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#71717a]">
            Companion Reference
          </div>
          <h1 className="font-serif-display text-3xl sm:text-4xl text-[#18181b]">
            Study Hub, Flashcards &amp; Formulas
          </h1>
          <p className="text-sm text-[#4a4a50]">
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
                    className={`px-3 py-1.5 text-xs rounded-sm border cursor-pointer transition-colors ${
                      filter === s
                        ? 'bg-[#1b365d] text-white border-[#1b365d]'
                        : 'bg-white text-[#4a4a50] border-[#d8d4ca] hover:border-[#18181b]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button
                onClick={handleShuffle}
                className="px-3 py-1.5 text-xs font-mono-tech bg-white border border-[#c7c2b6] hover:border-[#18181b] rounded-sm flex items-center gap-1.5 cursor-pointer"
              >
                <Shuffle className="w-3 h-3" /> Shuffle
              </button>
            </div>

            {activeCard && (
              <div
                onClick={() => setFlipped((f) => !f)}
                className="sheet min-h-[260px] p-8 sm:p-10 flex flex-col justify-between cursor-pointer hover:border-[#1b365d] transition-colors select-none"
              >
                <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#71717a]">
                  <span className="uppercase">{activeCard.subject}</span>
                  <span>
                    {flipped ? 'ANSWER' : 'QUESTION'} · {cardIdx + 1} / {deck.length}
                  </span>
                </div>

                <div className="py-6">
                  <p
                    className={`leading-snug ${
                      flipped
                        ? 'text-base sm:text-lg text-[#27272a]'
                        : 'font-serif-display text-2xl sm:text-[28px] text-[#18181b]'
                    }`}
                  >
                    {flipped ? activeCard.back : activeCard.front}
                  </p>
                  {!flipped && showHint && (
                    <p className="mt-4 font-mono-tech text-xs text-[#234e70]">
                      Hint: {activeCard.hint}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between rule-t border-[#e7e4dc] pt-3 text-xs text-[#71717a]">
                  <span>Click card to flip</span>
                  {mastered.includes(activeCard.id) && (
                    <span className="font-mono-tech text-[#265947] font-medium flex items-center gap-1">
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
                  className="px-4 py-2 text-xs font-medium bg-white border border-[#c7c2b6] hover:bg-[#faf9f5] rounded-sm cursor-pointer"
                >
                  ← Previous
                </button>
                <button
                  onClick={() => {
                    setCardIdx((i) => (i + 1) % deck.length);
                    setFlipped(false);
                    setShowHint(false);
                  }}
                  className="px-4 py-2 text-xs font-medium bg-[#1b365d] hover:bg-[#132744] text-white rounded-sm cursor-pointer"
                >
                  Next Card →
                </button>
              </div>

              <div className="flex gap-2">
                {!flipped && (
                  <button
                    onClick={() => setShowHint((h) => !h)}
                    className="px-3 py-2 text-xs font-mono-tech bg-white border border-[#d8d4ca] hover:border-[#18181b] rounded-sm cursor-pointer"
                  >
                    {showHint ? 'Hide Hint' : 'Show Hint'}
                  </button>
                )}
                <button
                  onClick={toggleMastered}
                  className={`px-3 py-2 text-xs font-medium rounded-sm border cursor-pointer ${
                    activeCard && mastered.includes(activeCard.id)
                      ? 'bg-[#265947] text-white border-[#265947]'
                      : 'bg-white text-[#265947] border-[#265947] hover:bg-[#edf3ef]'
                  }`}
                >
                  {activeCard && mastered.includes(activeCard.id) ? 'Mastered' : 'Mark Mastered'}
                </button>
              </div>
            </div>
          </div>

          {/* Pomodoro Focus Timer */}
          <div className="lg:col-span-4 sheet p-6 space-y-5">
            <div className="flex items-baseline justify-between rule-b border-[#e7e4dc] pb-3">
              <h2 className="font-serif-display text-xl text-[#18181b]">Focus Timer</h2>
              <span className="font-mono-tech text-[10px] uppercase text-[#71717a]">
                Pomodoro
              </span>
            </div>

            <div className="flex border border-[#c7c2b6] rounded-sm overflow-hidden text-xs">
              <button
                onClick={() => switchTimerMode('focus')}
                className={`flex-1 py-2 cursor-pointer ${
                  timerMode === 'focus' ? 'bg-[#18181b] text-white font-medium' : 'bg-white text-[#4a4a50]'
                }`}
              >
                25 min Study
              </button>
              <button
                onClick={() => switchTimerMode('break')}
                className={`flex-1 py-2 cursor-pointer ${
                  timerMode === 'break' ? 'bg-[#18181b] text-white font-medium' : 'bg-white text-[#4a4a50]'
                }`}
              >
                5 min Break
              </button>
            </div>

            <div className="text-center py-6 bg-[#faf9f5] border border-[#e7e4dc] rounded-sm">
              <div className="font-mono-tech text-5xl font-semibold tracking-tight text-[#18181b]">
                {mins}:{secs}
              </div>
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#71717a] mt-2">
                {secondsLeft === 0 ? 'Session Complete' : timerMode === 'focus' ? 'Deep Focus' : 'Short Break'}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setRunning((r) => !r)}
                className="flex-1 py-2.5 text-xs font-medium bg-[#1b365d] hover:bg-[#132744] text-white rounded-sm flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {running ? 'Pause' : 'Start Timer'}
              </button>
              <button
                onClick={() => switchTimerMode(timerMode)}
                className="px-3.5 py-2.5 text-xs bg-white border border-[#c7c2b6] hover:bg-[#f6f4ef] rounded-sm cursor-pointer"
                title="Reset timer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="rule-t border-[#e7e4dc] pt-3 flex justify-between text-xs text-[#4a4a50]">
              <span>Deck progress</span>
              <span className="font-mono-tech font-medium text-[#18181b]">
                {mastered.length} / {FLASHCARDS.length} mastered
              </span>
            </div>
          </div>
        </section>

        {/* Formula & Equation Reference Sheet */}
        <section className="sheet p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 rule-b border-[#e7e4dc] pb-3">
            <h2 className="font-serif-display text-2xl text-[#18181b]">
              STEM Equation &amp; Reference Sheet
            </h2>
            <span className="font-mono-tech text-[11px] text-[#71717a]">
              Quick Exam Revision
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="font-mono-tech text-[11px] uppercase tracking-wider text-[#71717a] rule-b border-[#d8d4ca]">
                  <th className="py-2.5 pr-4 font-medium">Subject</th>
                  <th className="py-2.5 pr-4 font-medium">Concept</th>
                  <th className="py-2.5 pr-4 font-medium">Expression</th>
                  <th className="py-2.5 font-medium">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e7e4dc] text-[#27272a]">
                {FORMULA_SHEET.map((f) => (
                  <tr key={f.name} className="hover:bg-[#faf9f5]">
                    <td className="py-3 pr-4 font-mono-tech text-[11px] text-[#71717a] whitespace-nowrap">
                      {f.subject}
                    </td>
                    <td className="py-3 pr-4 font-medium text-[#18181b] whitespace-nowrap">
                      {f.name}
                    </td>
                    <td className="py-3 pr-4 whitespace-nowrap">
                      <code className="font-mono-tech text-xs bg-[#f6f4ef] border border-[#e7e4dc] px-2 py-0.5 rounded-sm text-[#1b365d]">
                        {f.expression}
                      </code>
                    </td>
                    <td className="py-3 text-[#4a4a50]">{f.notes}</td>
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
