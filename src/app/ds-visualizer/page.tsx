'use client';

import React, { useState, useEffect } from 'react';
import { useStore, type QuizSubmissionResult } from '@/store/useStore';
import { QUIZ_BANK, generateExplanation } from '@/lib/scienceverseData';
import Header from '@/components/Header';
import AITutorPanel from '@/components/AITutorPanel';
import {
  Cpu,
  Sparkles,
  Plus,
  Trash2,
  Search,
  RotateCcw,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';

type Topic = 'array' | 'stack' | 'queue' | 'linkedlist' | 'bst';

interface BSTNode {
  value: number;
  left: BSTNode | null;
  right: BSTNode | null;
}

interface PositionedNode extends BSTNode {
  x: number;
  y: number;
  leftPos: PositionedNode | null;
  rightPos: PositionedNode | null;
}

function insertBST(node: BSTNode | null, value: number): BSTNode {
  if (!node) return { value, left: null, right: null };
  if (value === node.value) return node;
  if (value < node.value) {
    return { ...node, left: insertBST(node.left, value) };
  }
  return { ...node, right: insertBST(node.right, value) };
}

function layoutBST(
  node: BSTNode | null,
  x = 300,
  y = 48,
  spread = 140
): PositionedNode | null {
  if (!node) return null;
  return {
    ...node,
    x,
    y,
    leftPos: layoutBST(node.left, x - spread, y + 66, Math.max(42, spread * 0.55)),
    rightPos: layoutBST(node.right, x + spread, y + 66, Math.max(42, spread * 0.55)),
  };
}

function createInitialBST(): BSTNode {
  return [20, 10, 30, 5, 15, 25, 35].reduce<BSTNode | null>(
    (root, val) => insertBST(root, val),
    null
  )!;
}

export default function DSVisualizerPage() {
  const { setCourse, submitQuizAttempt, hydrated, hydrate } = useStore();

  const [topic, setTopic] = useState<Topic>('array');
  const [elements, setElements] = useState<number[]>([12, 45, 8, 23, 56]);
  const [inputValue, setInputValue] = useState('');
  const [highlightIdx, setHighlightIdx] = useState<number | null>(null);
  const [highlightBSTVal, setHighlightBSTVal] = useState<number | null>(null);
  const [activeStep, setActiveStep] = useState<string>('Ready for operations');

  const [bstRoot, setBstRoot] = useState<BSTNode | null>(() => createInitialBST());
  const [aiExplanation, setAiExplanation] = useState<string>('');

  // Quiz state
  const [quizMode, setQuizMode] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [quizResult, setQuizResult] = useState<QuizSubmissionResult | null>(null);
  const quizQuestions = QUIZ_BANK['ds-visualizer'];

  useEffect(() => {
    if (!hydrated) hydrate();
    setCourse('ds-visualizer');
    return () => setCourse(null);
  }, [hydrated, hydrate, setCourse]);

  const initializeData = (targetTopic: Topic = topic) => {
    setHighlightIdx(null);
    setHighlightBSTVal(null);
    setAiExplanation('');
    setInputValue('');
    setActiveStep(`Initialized ${targetTopic.toUpperCase()} structure`);

    if (targetTopic === 'array') setElements([12, 45, 8, 23, 56]);
    else if (targetTopic === 'stack') setElements([5, 10, 15, 20]);
    else if (targetTopic === 'queue') setElements([100, 200, 300]);
    else if (targetTopic === 'linkedlist') setElements([42, 17, 89, 5]);
    else {
      setBstRoot(createInitialBST());
      setElements([20, 10, 30, 5, 15, 25, 35]);
    }
  };

  useEffect(() => {
    initializeData(topic);
  }, [topic]);

  const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

  const handleInsert = async () => {
    const val = parseInt(inputValue, 10);
    if (Number.isNaN(val)) return;
    setInputValue('');
    setAiExplanation('');

    if (topic === 'array') {
      if (elements.length >= 8) {
        setActiveStep('Array display limit reached (max 8 items).');
        return;
      }
      setActiveStep(`Inserting ${val} at index ${elements.length}...`);
      setHighlightIdx(elements.length);
      await delay(500);
      setElements((prev) => [...prev, val]);
      setHighlightIdx(null);
      setActiveStep(`Inserted ${val} at index ${elements.length}.`);
    } else if (topic === 'stack') {
      if (elements.length >= 6) {
        setActiveStep('Stack Overflow! Display capacity is 6 elements.');
        return;
      }
      setActiveStep(`Pushing ${val} onto top of stack...`);
      await delay(450);
      setElements((prev) => [...prev, val]);
      setActiveStep(`Pushed ${val} (LIFO top updated).`);
    } else if (topic === 'queue') {
      if (elements.length >= 6) {
        setActiveStep('Queue is full (display capacity is 6 elements).');
        return;
      }
      setActiveStep(`Enqueuing ${val} at rear...`);
      await delay(450);
      setElements((prev) => [...prev, val]);
      setActiveStep(`Enqueued ${val} at rear of queue.`);
    } else if (topic === 'linkedlist') {
      if (elements.length >= 6) {
        setActiveStep('Linked list display limit reached (max 6 nodes).');
        return;
      }
      setActiveStep(`Inserting node ${val} at Head...`);
      setHighlightIdx(0);
      await delay(500);
      setElements((prev) => [val, ...prev]);
      setHighlightIdx(null);
      setActiveStep(`Inserted ${val} as the new Head node.`);
    } else {
      if (elements.includes(val)) {
        setActiveStep(`Value ${val} already exists in the BST.`);
        return;
      }
      let current = bstRoot;
      while (current) {
        setHighlightBSTVal(current.value);
        setActiveStep(
          val < current.value
            ? `${val} < ${current.value}: moving LEFT`
            : `${val} > ${current.value}: moving RIGHT`
        );
        await delay(650);
        current = val < current.value ? current.left : current.right;
      }
      setBstRoot((prev) => insertBST(prev, val));
      setElements((prev) => [...prev, val]);
      setHighlightBSTVal(val);
      setActiveStep(`Inserted ${val} into BST.`);
      await delay(600);
      setHighlightBSTVal(null);
    }
  };

  const handleDelete = async () => {
    setAiExplanation('');
    if (elements.length === 0) {
      setActiveStep('Structure is already empty.');
      return;
    }

    if (topic === 'array') {
      const idx = inputValue ? parseInt(inputValue, 10) : elements.length - 1;
      setInputValue('');
      if (Number.isNaN(idx) || idx < 0 || idx >= elements.length) {
        setActiveStep('Enter a valid index to delete (or leave blank to remove last).');
        return;
      }
      setHighlightIdx(idx);
      setActiveStep(`Deleting element at index ${idx}...`);
      await delay(500);
      setElements((prev) => prev.filter((_, i) => i !== idx));
      setHighlightIdx(null);
      setActiveStep(`Deleted element at index ${idx}.`);
    } else if (topic === 'stack') {
      const topIdx = elements.length - 1;
      setHighlightIdx(topIdx);
      setActiveStep(`Popping top value ${elements[topIdx]}...`);
      await delay(500);
      setElements((prev) => prev.slice(0, -1));
      setHighlightIdx(null);
      setActiveStep(`Popped ${elements[topIdx]} from stack.`);
    } else if (topic === 'queue') {
      setHighlightIdx(0);
      setActiveStep(`Dequeuing front value ${elements[0]}...`);
      await delay(500);
      setElements((prev) => prev.slice(1));
      setHighlightIdx(null);
      setActiveStep(`Dequeued ${elements[0]} from front.`);
    } else if (topic === 'linkedlist') {
      setHighlightIdx(0);
      setActiveStep(`Removing Head node ${elements[0]}...`);
      await delay(500);
      setElements((prev) => prev.slice(1));
      setHighlightIdx(null);
      setActiveStep(`Removed Head node; next node is now Head.`);
    } else {
      setBstRoot(null);
      setElements([]);
      setHighlightBSTVal(null);
      setActiveStep('Cleared BST. Insert new values to rebuild.');
    }
  };

  const handleSearch = async () => {
    const val = parseInt(inputValue, 10);
    if (Number.isNaN(val)) return;
    setInputValue('');
    setAiExplanation('');

    if (topic !== 'bst') {
      for (let i = 0; i < elements.length; i++) {
        setHighlightIdx(i);
        setActiveStep(`Checking index ${i} (${elements[i]}) against target ${val}...`);
        await delay(550);
        if (elements[i] === val) {
          setActiveStep(`Found ${val} at index ${i}!`);
          return;
        }
      }
      setHighlightIdx(null);
      setActiveStep(`Value ${val} not found.`);
    } else {
      let current = bstRoot;
      while (current) {
        setHighlightBSTVal(current.value);
        setActiveStep(`Comparing target ${val} with node ${current.value}...`);
        await delay(650);
        if (val === current.value) {
          setActiveStep(`Found node ${val} in the BST!`);
          return;
        }
        current = val < current.value ? current.left : current.right;
      }
      setHighlightBSTVal(null);
      setActiveStep(`Value ${val} not found in BST.`);
    }
  };

  const positionedBST = topic === 'bst' ? layoutBST(bstRoot) : null;

  const renderBSTSvg = (node: PositionedNode | null): React.ReactNode => {
    if (!node) return null;
    const isHighlighted = highlightBSTVal === node.value;
    return (
      <g key={node.value}>
        {node.leftPos && (
          <>
            <line
              x1={node.x}
              y1={node.y}
              x2={node.leftPos.x}
              y2={node.leftPos.y}
              stroke="#cbd5e1"
              strokeWidth="2"
            />
            {renderBSTSvg(node.leftPos)}
          </>
        )}
        {node.rightPos && (
          <>
            <line
              x1={node.x}
              y1={node.y}
              x2={node.rightPos.x}
              y2={node.rightPos.y}
              stroke="#cbd5e1"
              strokeWidth="2"
            />
            {renderBSTSvg(node.rightPos)}
          </>
        )}
        <circle
          cx={node.x}
          cy={node.y}
          r="20"
          fill={isHighlighted ? '#4f46e5' : '#ffffff'}
          stroke={isHighlighted ? '#3730a3' : '#6366f1'}
          strokeWidth="2.5"
        />
        <text
          x={node.x}
          y={node.y + 4}
          textAnchor="middle"
          fill={isHighlighted ? '#ffffff' : '#0f172a'}
          fontSize="12"
          fontWeight="700"
        >
          {node.value}
        </text>
      </g>
    );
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
    setQuizResult(submitQuizAttempt('ds-visualizer', answers));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 pb-14">
      <Header />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 uppercase tracking-wider">
              <Cpu className="w-4 h-4" />
              Module 03 • Computer Science
            </div>
            <h1 className="font-space font-bold text-2xl sm:text-3xl text-slate-900">
              DS & Algorithm Visualizer
            </h1>
            <p className="text-sm text-slate-600">
              Animate insert, delete, and search steps across linear structures and binary search trees.
            </p>
          </div>

          <button
            onClick={startQuiz}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white flex items-center gap-1.5 cursor-pointer shadow-xs shrink-0"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Take Quiz
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-slate-200 overflow-x-auto">
          {([
            { id: 'array', label: 'Array' },
            { id: 'stack', label: 'Stack (LIFO)' },
            { id: 'queue', label: 'Queue (FIFO)' },
            { id: 'linkedlist', label: 'Linked List' },
            { id: 'bst', label: 'Binary Search Tree' },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setTopic(tab.id)}
              className={`px-4 py-2.5 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                topic === tab.id
                  ? 'border-indigo-600 text-indigo-700'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Visualizer & Controls */}
          <div className="lg:col-span-8 space-y-5">
            <div className="academic-card relative min-h-[360px] p-6 bg-white flex items-center justify-center overflow-x-auto">
              {topic !== 'bst' ? (
                <div
                  className={`flex gap-3 items-center justify-center ${
                    topic === 'stack'
                      ? 'flex-col-reverse justify-end w-40 min-h-[260px] border-x-2 border-b-2 border-slate-300 rounded-b-xl px-4 pb-3 bg-slate-50/70'
                      : 'flex-wrap'
                  }`}
                >
                  {elements.map((el, idx) => {
                    const isHighlighted = idx === highlightIdx;
                    return (
                      <div key={`${el}-${idx}`} className="flex items-center">
                        <div
                          className={`w-16 h-14 rounded-xl border-2 flex flex-col items-center justify-center transition-all duration-300 ${
                            isHighlighted
                              ? 'bg-indigo-600 border-indigo-700 text-white scale-105 shadow-md'
                              : 'bg-slate-50 border-slate-300 text-slate-900'
                          }`}
                        >
                          <span className="text-sm font-bold font-mono">{el}</span>
                          <span
                            className={`text-[9px] font-semibold uppercase ${
                              isHighlighted ? 'text-indigo-100' : 'text-slate-500'
                            }`}
                          >
                            {topic === 'array'
                              ? `[${idx}]`
                              : topic === 'stack' && idx === elements.length - 1
                              ? 'TOP'
                              : topic === 'queue' && idx === 0
                              ? 'FRONT'
                              : topic === 'queue' && idx === elements.length - 1
                              ? 'REAR'
                              : topic === 'linkedlist' && idx === 0
                              ? 'HEAD'
                              : ''}
                          </span>
                        </div>
                        {topic === 'linkedlist' && idx < elements.length - 1 && (
                          <ArrowRight className="w-5 h-5 text-indigo-500 mx-1.5" />
                        )}
                      </div>
                    );
                  })}
                  {elements.length === 0 && (
                    <div className="text-sm text-slate-400 font-mono">Structure is empty</div>
                  )}
                </div>
              ) : (
                <svg viewBox="0 0 600 280" className="w-full h-[290px]">
                  {positionedBST ? (
                    renderBSTSvg(positionedBST)
                  ) : (
                    <text
                      x="300"
                      y="140"
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="14"
                      fontFamily="monospace"
                    >
                      BST is empty — insert a number to begin
                    </text>
                  )}
                </svg>
              )}

              {/* Log Bar */}
              <div className="absolute bottom-3 left-3 right-3 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 flex items-center justify-between text-xs text-slate-700 font-mono">
                <span className="truncate pr-2">{activeStep}</span>
                <button
                  onClick={() => initializeData(topic)}
                  className="text-slate-500 hover:text-slate-900 flex items-center gap-1 shrink-0 cursor-pointer"
                  title="Reset structure"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>
            </div>

            {/* Operations Bar */}
            <div className="academic-card p-5 flex flex-wrap items-center gap-3">
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleInsert();
                }}
                placeholder={topic === 'array' ? 'Value (or index for delete)' : 'Enter integer value...'}
                className="flex-1 min-w-[180px] px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
              />
              <button
                onClick={handleInsert}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Insert
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                {topic === 'bst' ? 'Clear' : 'Delete'}
              </button>
              <button
                onClick={handleSearch}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 flex items-center gap-1.5 cursor-pointer"
              >
                <Search className="w-4 h-4 text-indigo-600" />
                Search
              </button>
            </div>
          </div>

          {/* Analyst / Quiz Panel */}
          <div className="lg:col-span-4">
            {!quizMode ? (
              <div className="academic-card p-6 space-y-5">
                <h2 className="font-space font-bold text-lg text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                  <Sparkles className="w-4 h-4 text-indigo-700" />
                  Algorithm Analyst
                </h2>

                <p className="text-xs text-slate-600 leading-relaxed">
                  Perform operations on the active data structure, then generate a concise time-complexity and behavioral summary.
                </p>

                <button
                  onClick={() =>
                    setAiExplanation(generateExplanation(topic, activeStep))
                  }
                  className="w-full py-2.5 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-indigo-700 text-white transition-colors cursor-pointer"
                >
                  Explain Complexity & Rules
                </button>

                {aiExplanation && (
                  <div className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-4 space-y-1.5">
                    <div className="text-[11px] font-semibold text-indigo-800 uppercase tracking-wider">
                      Complexity Summary
                    </div>
                    <p className="text-xs text-slate-800 whitespace-pre-line leading-relaxed">
                      {aiExplanation}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="academic-card p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h2 className="font-space font-bold text-lg text-slate-900 flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-indigo-700" />
                    CS Algorithms Quiz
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
                                    ? 'bg-indigo-50 border-indigo-600 text-indigo-900'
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
                              <span className="font-semibold text-indigo-700">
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
                      className="w-full py-2.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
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
