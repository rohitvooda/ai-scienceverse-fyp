'use client';

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { useStore, type QuizSubmissionResult } from '@/store/useStore';
import {
  QUIZ_BANK,
  ORGANELLE_MATRIX,
  generateExplanation,
} from '@/lib/scienceverseData';
import type { CellType } from '@/components/Cell3DCanvas';
import Header from '@/components/Header';
import AITutorPanel from '@/components/AITutorPanel';
import { Volume2, VolumeX, CheckCircle2, AlertCircle } from 'lucide-react';

interface Organelle {
  name: string;
  key: string;
  color: string;
  cellTypes: CellType[];
  description: string;
  facts: string;
}

const organelles: Organelle[] = [
  {
    name: 'Nucleus',
    key: 'nucleus',
    color: '#1b365d',
    cellTypes: ['animal', 'plant'],
    description:
      'Houses chromosomal DNA and coordinates transcription, growth, and mitotic division.',
    facts:
      'Enclosed by a double membrane called the nuclear envelope perforated by nuclear pores.',
  },
  {
    name: 'Mitochondria',
    key: 'mitochondria',
    color: '#9c4221',
    cellTypes: ['animal', 'plant'],
    description:
      'Performs aerobic cellular respiration to synthesize ATP from glucose and oxygen.',
    facts:
      'Contains independent circular DNA and inner membrane folds (cristae) to expand surface area.',
  },
  {
    name: 'Ribosomes',
    key: 'ribosomes',
    color: '#234e70',
    cellTypes: ['animal', 'plant'],
    description:
      'Translates messenger RNA (mRNA) sequences into folded polypeptide chains.',
    facts:
      'Not membrane-bound; found both suspended in cytosol and attached to rough ER.',
  },
  {
    name: 'Cell Membrane',
    key: 'membrane',
    color: '#9c6644',
    cellTypes: ['animal', 'plant'],
    description:
      'A phospholipid bilayer embedded with protein channels regulating selective transport.',
    facts:
      'Maintains homeostasis by controlling ion gradients, nutrient import, and waste export.',
  },
  {
    name: 'Golgi Apparatus',
    key: 'golgi',
    color: '#7f4f6b',
    cellTypes: ['animal', 'plant'],
    description:
      'Modifies, tags, and packages proteins into vesicles for secretion or organelle delivery.',
    facts:
      'Composed of stacked flattened membrane cisternae with distinct cis and trans faces.',
  },
  {
    name: 'Endoplasmic Reticulum',
    key: 'er',
    color: '#4c6b53',
    cellTypes: ['animal', 'plant'],
    description:
      'Continuous membrane network handling protein folding (rough ER) and lipid synthesis (smooth ER).',
    facts:
      'Often accounts for over half of the total membrane surface area in a eukaryotic cell.',
  },
  {
    name: 'Cell Wall',
    key: 'cell-wall',
    color: '#265947',
    cellTypes: ['plant'],
    description:
      'Rigid cellulose outer layer surrounding the plasma membrane of plant cells.',
    facts:
      'Provides mechanical strength and prevents osmotic bursting when water enters the cell.',
  },
  {
    name: 'Chloroplast',
    key: 'chloroplast',
    color: '#2d6a4f',
    cellTypes: ['plant'],
    description:
      'Converts sunlight, CO₂, and water into glucose and oxygen via chlorophyll-driven photosynthesis.',
    facts:
      'Like mitochondria, chloroplasts carry their own genome and divide independently.',
  },
  {
    name: 'Central Vacuole',
    key: 'vacuole',
    color: '#4a7c8c',
    cellTypes: ['plant'],
    description:
      'Fluid-filled sac occupying up to 80–90% of mature plant cell volume, sustaining turgor pressure.',
    facts:
      'Stores water, minerals, and defensive metabolites while keeping plant stems upright.',
  },
];

const Cell3DCanvas = dynamic(() => import('@/components/Cell3DCanvas'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[430px] flex items-center justify-center bg-[#faf9f5]">
      <span className="font-mono-tech text-xs text-[#71717a]">Initializing 3D specimen...</span>
    </div>
  ),
});

export default function CellExplorerPage() {
  const { setCourse, submitQuizAttempt, hydrated, hydrate } = useStore();
  const [cellType, setCellType] = useState<CellType>('animal');
  const [selectedOrganelle, setSelectedOrganelle] = useState<Organelle>(organelles[0]);
  const [simpleNote, setSimpleNote] = useState('');
  const [isReading, setIsReading] = useState(false);

  const [quizMode, setQuizMode] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [quizResult, setQuizResult] = useState<QuizSubmissionResult | null>(null);
  const quizQuestions = QUIZ_BANK['cell-explorer'];

  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    if (!hydrated) hydrate();
    setCourse('cell-explorer');
    if (typeof window !== 'undefined') synthRef.current = window.speechSynthesis;
    return () => {
      setCourse(null);
      if (synthRef.current?.speaking) synthRef.current.cancel();
    };
  }, [hydrated, hydrate, setCourse]);

  const stopSpeaking = () => {
    if (synthRef.current?.speaking) synthRef.current.cancel();
    setIsReading(false);
  };

  const speakText = (text: string) => {
    if (!synthRef.current) return;
    stopSpeaking();
    const utterance = new SpeechSynthesisUtterance(
      text.replace(/[#*`_$\-\[\]()]/g, '').trim()
    );
    utterance.onend = () => setIsReading(false);
    utterance.onerror = () => setIsReading(false);
    setIsReading(true);
    synthRef.current.speak(utterance);
  };

  const visibleOrganelles = organelles.filter((o) => o.cellTypes.includes(cellType));

  const switchCellType = (type: CellType) => {
    setCellType(type);
    stopSpeaking();
    setSimpleNote('');
    if (type === 'animal' && !selectedOrganelle.cellTypes.includes('animal')) {
      setSelectedOrganelle(organelles[0]);
    }
  };

  const selectByKey = (key: string) => {
    const found = organelles.find((o) => o.key === key);
    if (found) {
      setSelectedOrganelle(found);
      setSimpleNote('');
      stopSpeaking();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f4ef] pb-16">
      <Header />

      <main className="flex-1 w-full max-w-6xl mx-auto px-5 md:px-8 py-10 space-y-10">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 pb-6 rule-b">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#265947] font-semibold">
              Lab 01 · Cell Biology
            </div>
            <h1 className="font-serif-display text-3xl sm:text-4xl text-[#18181b]">
              Eukaryotic Cell Explorer
            </h1>
            <p className="text-sm text-[#4a4a50]">
              Compare Animal and Plant cell architecture interactively in 3D.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex border border-[#c7c2b6] rounded-sm bg-white overflow-hidden text-xs">
              {(['animal', 'plant'] as CellType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => switchCellType(type)}
                  className={`px-3.5 py-2 capitalize cursor-pointer transition-colors ${
                    cellType === type
                      ? 'bg-[#265947] text-white font-medium'
                      : 'text-[#4a4a50] hover:bg-[#f6f4ef]'
                  }`}
                >
                  {type} Cell
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                setAnswers({});
                setQuizResult(null);
                setQuizMode(true);
              }}
              className="px-4 py-2 text-xs font-medium bg-[#1b365d] hover:bg-[#132744] text-white rounded-sm cursor-pointer"
            >
              Take Quiz
            </button>
          </div>
        </div>

        {/* Main Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Viewer */}
          <div className="lg:col-span-7 space-y-4">
            <div className="sheet overflow-hidden relative h-[430px]">
              <Cell3DCanvas
                cellType={cellType}
                selectedKey={selectedOrganelle.key}
                onSelectOrganelle={selectByKey}
              />
              <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center bg-white/95 border border-[#d8d4ca] px-3 py-1.5 rounded-sm font-mono-tech text-[11px] text-[#52525b]">
                <span>Drag to rotate · Scroll to zoom · Click organelle</span>
                <span className="text-[#265947]">{visibleOrganelles.length} structures</span>
              </div>
            </div>

            {/* Organelle Index Buttons */}
            <div className="flex flex-wrap gap-2">
              {visibleOrganelles.map((o) => {
                const active = selectedOrganelle.key === o.key;
                return (
                  <button
                    key={o.key}
                    onClick={() => selectByKey(o.key)}
                    className={`px-3 py-1.5 text-xs rounded-sm border flex items-center gap-2 cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#18181b] text-white border-[#18181b]'
                        : 'bg-white text-[#3f3f46] border-[#d8d4ca] hover:border-[#18181b]'
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: o.color }}
                    />
                    {o.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Specimen Notes or Quiz */}
          <div className="lg:col-span-5">
            {!quizMode ? (
              <div className="sheet p-6 space-y-5">
                <div className="flex items-baseline justify-between rule-b border-[#e7e4dc] pb-3">
                  <h2 className="font-serif-display text-2xl text-[#18181b]">
                    {selectedOrganelle.name}
                  </h2>
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#71717a]">
                    {selectedOrganelle.cellTypes.length === 2 ? 'Animal & Plant' : 'Plant Only'}
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#71717a] mb-1">
                      Function
                    </div>
                    <p className="text-sm text-[#27272a] leading-relaxed">
                      {selectedOrganelle.description}
                    </p>
                  </div>

                  <div className="sheet-subtle p-4">
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#71717a] mb-1">
                      Key Structural Note
                    </div>
                    <p className="text-xs text-[#4a4a50] leading-relaxed">
                      {selectedOrganelle.facts}
                    </p>
                  </div>
                </div>

                <div className="pt-4 rule-t border-[#e7e4dc] space-y-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        setSimpleNote(
                          generateExplanation(
                            selectedOrganelle.name,
                            selectedOrganelle.description
                          )
                        )
                      }
                      className="flex-1 py-2 px-3 text-xs font-medium bg-[#1b365d] hover:bg-[#132744] text-white rounded-sm cursor-pointer"
                    >
                      Plain-Language Explanation
                    </button>
                    <button
                      onClick={() =>
                        isReading
                          ? stopSpeaking()
                          : speakText(simpleNote || selectedOrganelle.description)
                      }
                      className="py-2 px-3 text-xs font-medium bg-white border border-[#c7c2b6] hover:bg-[#f6f4ef] text-[#18181b] rounded-sm flex items-center gap-1.5 cursor-pointer"
                    >
                      {isReading ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                      {isReading ? 'Stop' : 'Listen'}
                    </button>
                  </div>

                  {simpleNote && (
                    <div className="border-l-2 border-[#265947] pl-4 py-1 text-xs text-[#3f3f46] whitespace-pre-line leading-relaxed">
                      {simpleNote}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="sheet p-6 space-y-5">
                <div className="flex items-baseline justify-between rule-b border-[#e7e4dc] pb-3">
                  <h2 className="font-serif-display text-xl text-[#18181b]">
                    Cell Biology Quiz
                  </h2>
                  <button
                    onClick={() => {
                      setQuizMode(false);
                      setQuizResult(null);
                    }}
                    className="font-mono-tech text-[11px] text-[#71717a] hover:text-[#18181b] cursor-pointer"
                  >
                    Close
                  </button>
                </div>

                {!quizResult ? (
                  <div className="space-y-5 max-h-[420px] overflow-y-auto pr-1">
                    {quizQuestions.map((q, idx) => (
                      <div key={q.id} className="space-y-2">
                        <div className="font-mono-tech text-[10px] text-[#71717a]">
                          QUESTION {idx + 1} / {quizQuestions.length}
                        </div>
                        <p className="text-sm font-medium text-[#18181b]">{q.question_text}</p>
                        <div className="grid grid-cols-1 gap-1.5">
                          {q.options.map((opt) => (
                            <button
                              key={opt}
                              onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt }))}
                              className={`text-left px-3 py-2 text-xs rounded-sm border cursor-pointer transition-colors ${
                                answers[q.id] === opt
                                  ? 'bg-[#edf3ef] border-[#265947] text-[#18181b] font-medium'
                                  : 'bg-white border-[#d8d4ca] text-[#4a4a50] hover:bg-[#faf9f5]'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
                    <div className="sheet-subtle p-4 text-center space-y-1">
                      <div className="font-serif-display text-xl text-[#18181b]">
                        Score: {quizResult.score} / {quizResult.total}
                      </div>
                      <div className="font-mono-tech text-xs text-[#265947]">
                        +{quizResult.xp_gained} XP {quizResult.passed ? '· Passed' : '· Review recommended'}
                      </div>
                      {quizResult.unlocked_badges.length > 0 && (
                        <div className="text-xs text-[#1b365d] font-medium pt-1">
                          Badge unlocked: {quizResult.unlocked_badges.join(', ')}
                        </div>
                      )}
                    </div>
                    {quizQuestions.map((q, idx) => {
                      const fb = quizResult.explanations[q.id];
                      return (
                        <div key={q.id} className="rule-b border-[#e7e4dc] pb-3 text-xs space-y-1">
                          <div className="flex items-start gap-1.5 font-medium text-[#18181b]">
                            {fb?.correct ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#265947] mt-0.5 shrink-0" />
                            ) : (
                              <AlertCircle className="w-3.5 h-3.5 text-[#9c4221] mt-0.5 shrink-0" />
                            )}
                            <span>{idx + 1}. {q.question_text}</span>
                          </div>
                          <div className="text-[#265947] font-mono-tech text-[11px]">
                            Answer: {q.correct_answer}
                          </div>
                          <p className="text-[#52525b] leading-relaxed">{q.explanation}</p>
                        </div>
                      );
                    })}
                  </div>
                )}

                <button
                  onClick={() => {
                    if (quizResult) {
                      setAnswers({});
                      setQuizResult(null);
                    } else if (Object.keys(answers).length < quizQuestions.length) {
                      alert('Please answer all questions before submitting.');
                    } else {
                      setQuizResult(submitQuizAttempt('cell-explorer', answers));
                    }
                  }}
                  className="w-full py-2.5 text-xs font-medium bg-[#265947] hover:bg-[#1e4638] text-white rounded-sm cursor-pointer"
                >
                  {quizResult ? 'Retake Quiz' : 'Submit Answers'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Animal vs. Plant Organelle Comparison Matrix */}
        <section className="sheet p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 rule-b border-[#e7e4dc] pb-3">
            <h2 className="font-serif-display text-2xl text-[#18181b]">
              Animal vs. Plant Organelle Comparison
            </h2>
            <span className="font-mono-tech text-[11px] text-[#71717a]">
              Reference Table 1.1
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="font-mono-tech text-[11px] uppercase tracking-wider text-[#71717a] rule-b border-[#d8d4ca]">
                  <th className="py-2.5 pr-4 font-medium">Organelle</th>
                  <th className="py-2.5 pr-4 font-medium">Animal</th>
                  <th className="py-2.5 pr-4 font-medium">Plant</th>
                  <th className="py-2.5 pr-4 font-medium">Membrane</th>
                  <th className="py-2.5 font-medium">Primary Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e7e4dc] text-[#27272a]">
                {ORGANELLE_MATRIX.map((row) => (
                  <tr key={row.organelle} className="hover:bg-[#faf9f5]">
                    <td className="py-2.5 pr-4 font-medium text-[#18181b]">{row.organelle}</td>
                    <td className="py-2.5 pr-4 font-mono-tech">{row.animal}</td>
                    <td className="py-2.5 pr-4 font-mono-tech">{row.plant}</td>
                    <td className="py-2.5 pr-4 text-[#52525b]">{row.membrane}</td>
                    <td className="py-2.5 text-[#4a4a50]">{row.role}</td>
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
