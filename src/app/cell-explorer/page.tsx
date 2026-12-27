'use client';

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { useStore, type QuizSubmissionResult } from '@/store/useStore';
import { QUIZ_BANK, generateExplanation } from '@/lib/scienceverseData';
import Header from '@/components/Header';
import AITutorPanel from '@/components/AITutorPanel';
import {
  Compass,
  Sparkles,
  Volume2,
  VolumeX,
  RefreshCw,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

interface Organelle {
  name: string;
  key: string;
  color: string;
  description: string;
  facts: string;
}

const organelles: Organelle[] = [
  {
    name: 'Nucleus',
    key: 'nucleus',
    color: '#4f46e5',
    description:
      'The nucleus is the control center of the cell. It houses DNA, which serves as the blueprint for building proteins and regulating cellular operations.',
    facts:
      'It is the largest organelle in animal cells and is enclosed by a double membrane called the nuclear envelope.',
  },
  {
    name: 'Mitochondria',
    key: 'mitochondria',
    color: '#e11d48',
    description:
      'Mitochondria are the energy generators of the cell. They convert glucose and oxygen into ATP, the chemical fuel used by cellular processes.',
    facts:
      'Mitochondria carry their own independent DNA and are widely thought to have evolved from ancient engulfed bacteria.',
  },
  {
    name: 'Ribosomes',
    key: 'ribosomes',
    color: '#0284c7',
    description:
      'Ribosomes are the protein assembly units of the cell. They read mRNA instructions copied from DNA and link amino acids into proteins.',
    facts:
      'Ribosomes are not membrane-bound. A single active human cell can contain millions of ribosomes.',
  },
  {
    name: 'Cell Membrane',
    key: 'membrane',
    color: '#d97706',
    description:
      'The cell membrane is a semi-permeable phospholipid bilayer surrounding the cell, regulating which molecules enter and leave.',
    facts:
      'It is flexible and contains embedded protein channels that act as selective gates for nutrients and ions.',
  },
  {
    name: 'Golgi Apparatus',
    key: 'golgi',
    color: '#db2777',
    description:
      'The Golgi apparatus modifies, sorts, packages, and ships proteins and lipids inside vesicles to their final destinations.',
    facts:
      'It consists of flattened membrane sacs called cisternae and was discovered by Camillo Golgi in 1898.',
  },
  {
    name: 'Endoplasmic Reticulum',
    key: 'er',
    color: '#059669',
    description:
      'The ER is a cellular transport network. Rough ER (with ribosomes) assembles proteins; Smooth ER synthesizes lipids and helps detoxify waste.',
    facts:
      'It accounts for more than half of the total membrane surface area inside a typical eukaryotic cell.',
  },
];

const Cell3DCanvas = dynamic(() => import('@/components/Cell3DCanvas'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[420px] flex items-center justify-center bg-slate-50">
      <div className="text-center space-y-2.5">
        <div className="w-9 h-9 border-3 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-slate-500 font-medium">Loading 3D Cell Model...</p>
      </div>
    </div>
  ),
});

export default function CellExplorerPage() {
  const { setCourse, submitQuizAttempt, hydrated, hydrate } = useStore();
  const [selectedOrganelle, setSelectedOrganelle] = useState<Organelle>(organelles[0]);
  const [aiExplanation, setAiExplanation] = useState<string>('');
  const [isReading, setIsReading] = useState(false);

  // Quiz state
  const [quizMode, setQuizMode] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [quizResult, setQuizResult] = useState<QuizSubmissionResult | null>(null);
  const quizQuestions = QUIZ_BANK['cell-explorer'];

  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    if (!hydrated) hydrate();
    setCourse('cell-explorer');
    if (typeof window !== 'undefined') {
      synthRef.current = window.speechSynthesis;
    }
    return () => {
      setCourse(null);
      if (synthRef.current && synthRef.current.speaking) {
        synthRef.current.cancel();
      }
    };
  }, [hydrated, hydrate, setCourse]);

  const stopSpeaking = () => {
    if (synthRef.current && synthRef.current.speaking) {
      synthRef.current.cancel();
    }
    setIsReading(false);
  };

  const speakText = (text: string) => {
    if (!synthRef.current) return;
    stopSpeaking();
    const cleanText = text.replace(/[#*`_$\-\[\]()]/g, '').trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.onend = () => setIsReading(false);
    utterance.onerror = () => setIsReading(false);
    setIsReading(true);
    synthRef.current.speak(utterance);
  };

  const handleSelectOrganelle = (organelle: Organelle) => {
    setSelectedOrganelle(organelle);
    setAiExplanation('');
    stopSpeaking();
  };

  const handleAIExplain = () => {
    const text = generateExplanation(selectedOrganelle.name, selectedOrganelle.description);
    setAiExplanation(text);
  };

  const startQuiz = () => {
    setAnswers({});
    setQuizResult(null);
    setQuizMode(true);
  };

  const handleSubmitQuiz = () => {
    if (Object.keys(answers).length < quizQuestions.length) {
      alert('Please answer all 5 questions before submitting.');
      return;
    }
    const result = submitQuizAttempt('cell-explorer', answers);
    setQuizResult(result);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 pb-14">
      <Header />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 uppercase tracking-wider">
              <Compass className="w-4 h-4" />
              Module 01 • Biology
            </div>
            <h1 className="font-space font-bold text-2xl sm:text-3xl text-slate-900">
              Biology Cell Explorer
            </h1>
            <p className="text-sm text-slate-600">
              Inspect organelles on the interactive 3D eukaryotic cell, generate simplified notes, and take the module quiz.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => handleSelectOrganelle(organelles[0])}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset View
            </button>
            <button
              onClick={startQuiz}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Take Quiz
            </button>
          </div>
        </div>

        {/* Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* 3D Viewer */}
          <div className="lg:col-span-7 space-y-4">
            <div className="academic-card overflow-hidden relative h-[460px]">
              <Cell3DCanvas
                selectedKey={selectedOrganelle.key}
                organelles={organelles}
                onSelectOrganelle={(key) => {
                  const found = organelles.find((o) => o.key === key);
                  if (found) handleSelectOrganelle(found);
                }}
              />
              <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur border border-slate-200 rounded-xl px-3.5 py-2 flex justify-between items-center text-[11px] text-slate-600">
                <span>Drag to rotate • Scroll to zoom • Click any organelle</span>
                <span className="font-mono text-emerald-700 font-semibold">Interactive 3D</span>
              </div>
            </div>

            {/* Organelle Selector Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {organelles.map((o) => {
                const active = selectedOrganelle.key === o.key;
                return (
                  <button
                    key={o.key}
                    onClick={() => handleSelectOrganelle(o)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left border transition-all flex items-center gap-2 cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: o.color }}
                    />
                    <span className="truncate">{o.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Info / Quiz Panel */}
          <div className="lg:col-span-5">
            {!quizMode ? (
              <div className="academic-card p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h2 className="font-space font-bold text-xl text-slate-900 flex items-center gap-2.5">
                    <span
                      className="w-3.5 h-3.5 rounded-full"
                      style={{ backgroundColor: selectedOrganelle.color }}
                    />
                    {selectedOrganelle.name}
                  </h2>
                  <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full uppercase">
                    Organelle
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1">
                      Primary Function
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {selectedOrganelle.description}
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                    <div className="text-[11px] font-semibold text-amber-700 uppercase tracking-wider mb-1">
                      Academic Note
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {selectedOrganelle.facts}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-4">
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      onClick={handleAIExplain}
                      className="flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-blue-700 text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Explain Like I&apos;m 10
                    </button>
                    {isReading ? (
                      <button
                        onClick={stopSpeaking}
                        className="py-2.5 px-4 rounded-xl text-xs font-semibold bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <VolumeX className="w-3.5 h-3.5" />
                        Stop Audio
                      </button>
                    ) : (
                      <button
                        onClick={() => speakText(aiExplanation || selectedOrganelle.description)}
                        className="py-2.5 px-4 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-blue-700" />
                        Read Aloud
                      </button>
                    )}
                  </div>

                  {aiExplanation && (
                    <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 space-y-1.5">
                      <div className="text-[11px] font-semibold text-blue-800 uppercase tracking-wider">
                        Simplified Explanation
                      </div>
                      <p className="text-xs text-slate-800 whitespace-pre-line leading-relaxed">
                        {aiExplanation}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="academic-card p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h2 className="font-space font-bold text-lg text-slate-900 flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-emerald-700" />
                    Biology Cell Quiz
                  </h2>
                  <button
                    onClick={() => {
                      setQuizMode(false);
                      setQuizResult(null);
                    }}
                    className="text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    Exit Quiz
                  </button>
                </div>

                {!quizResult ? (
                  <div className="space-y-5 max-h-[420px] overflow-y-auto pr-1">
                    {quizQuestions.map((q, idx) => (
                      <div key={q.id} className="space-y-2">
                        <div className="text-[11px] font-semibold text-slate-500 uppercase">
                          Question {idx + 1} of {quizQuestions.length}
                        </div>
                        <p className="text-sm font-semibold text-slate-900 leading-snug">
                          {q.question_text}
                        </p>
                        <div className="grid grid-cols-1 gap-2 pt-1">
                          {q.options.map((opt) => {
                            const selected = answers[q.id] === opt;
                            return (
                              <button
                                key={opt}
                                onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                                className={`w-full py-2.5 px-3.5 rounded-xl text-xs font-medium text-left border transition-colors cursor-pointer ${
                                  selected
                                    ? 'bg-emerald-50 border-emerald-600 text-emerald-900'
                                    : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
                    <div
                      className={`p-4 rounded-xl text-center border ${
                        quizResult.passed
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-rose-50 border-rose-200 text-rose-900'
                      }`}
                    >
                      <h3 className="font-space font-bold text-lg">
                        {quizResult.passed ? 'Module Passed!' : 'Keep Reviewing'}
                      </h3>
                      <p className="text-sm mt-1">
                        You scored <span className="font-bold">{quizResult.score}</span> /{' '}
                        <span className="font-bold">{quizResult.total}</span>
                      </p>
                      <div className="text-xs font-mono font-semibold text-blue-700 mt-1.5">
                        +{quizResult.xp_gained} XP earned
                      </div>
                      {quizResult.unlocked_badges.length > 0 && (
                        <div className="text-xs font-semibold text-amber-700 mt-1">
                          Badge unlocked: {quizResult.unlocked_badges.join(', ')}
                        </div>
                      )}
                    </div>

                    <div className="space-y-3">
                      {quizQuestions.map((q, idx) => {
                        const feedback = quizResult.explanations[q.id];
                        return (
                          <div
                            key={q.id}
                            className="border border-slate-200 bg-slate-50 rounded-xl p-3.5 text-xs space-y-1.5"
                          >
                            <p className="font-semibold text-slate-900 flex items-start gap-1.5">
                              {feedback?.correct ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              ) : (
                                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                              )}
                              <span>
                                {idx + 1}. {q.question_text}
                              </span>
                            </p>
                            <p className="text-slate-600">
                              Correct answer:{' '}
                              <span className="font-semibold text-emerald-700">
                                {q.correct_answer}
                              </span>
                            </p>
                            <p className="text-slate-600 bg-white border border-slate-200 rounded-lg p-2">
                              {q.explanation}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-slate-100">
                  {!quizResult ? (
                    <button
                      onClick={handleSubmitQuiz}
                      className="w-full py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                    >
                      Submit Answers
                    </button>
                  ) : (
                    <button
                      onClick={startQuiz}
                      className="w-full py-2.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 cursor-pointer"
                    >
                      Retake Quiz
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <AITutorPanel />
    </div>
  );
}
