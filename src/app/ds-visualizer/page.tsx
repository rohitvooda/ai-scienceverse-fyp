'use client';

import React, { useState, useEffect } from 'react';
import { useStore, type QuizSubmissionResult } from '@/store/useStore';
import {
  QUIZ_BANK,
  COMPLEXITY_TABLE,
  generateExplanation,
} from '@/lib/scienceverseData';
import Header from '@/components/Header';
import AITutorPanel from '@/components/AITutorPanel';
import { RotateCcw, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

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
  if (value < node.value) return { ...node, left: insertBST(node.left, value) };
  return { ...node, right: insertBST(node.right, value) };
}

function buildBST(values: number[]): BSTNode | null {
  return values.reduce<BSTNode | null>((root, val) => insertBST(root, val), null);
}

function layoutBST(node: BSTNode | null, x = 300, y = 44, spread = 138): PositionedNode | null {
  if (!node) return null;
  return {
    ...node,
    x,
    y,
    leftPos: layoutBST(node.left, x - spread, y + 60, Math.max(36, spread * 0.56)),
    rightPos: layoutBST(node.right, x + spread, y + 60, Math.max(36, spread * 0.56)),
  };
}

function traverseBST(node: BSTNode | null, order: 'inorder' | 'preorder' | 'postorder', out: number[] = []): number[] {
  if (!node) return out;
  if (order === 'preorder') out.push(node.value);
  traverseBST(node.left, order, out);
  if (order === 'inorder') out.push(node.value);
  traverseBST(node.right, order, out);
  if (order === 'postorder') out.push(node.value);
  return out;
}

export default function DSVisualizerPage() {
  const { setCourse, submitQuizAttempt, hydrated, hydrate } = useStore();

  const [topic, setTopic] = useState<Topic>('array');
  const [elements, setElements] = useState<number[]>([12, 45, 8, 23, 56]);
  const [inputValue, setInputValue] = useState('');
  const [highlightIdx, setHighlightIdx] = useState<number | null>(null);
  const [highlightBSTVal, setHighlightBSTVal] = useState<number | null>(null);
  const [activeStep, setActiveStep] = useState<string>('Ready');
  const [traversalOutput, setTraversalOutput] = useState<number[]>([]);

  const [bstRoot, setBstRoot] = useState<BSTNode | null>(() =>
    buildBST([20, 10, 30, 5, 15, 25, 35])
  );
  const [analysisNote, setAnalysisNote] = useState('');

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
    setTraversalOutput([]);
    setAnalysisNote('');
    setInputValue('');
    setActiveStep(`Initialized ${targetTopic.toUpperCase()}`);
    if (targetTopic === 'array') setElements([12, 45, 8, 23, 56]);
    else if (targetTopic === 'stack') setElements([5, 10, 15, 20]);
    else if (targetTopic === 'queue') setElements([100, 200, 300]);
    else if (targetTopic === 'linkedlist') setElements([42, 17, 89, 5]);
    else {
      const vals = [20, 10, 30, 5, 15, 25, 35];
      setBstRoot(buildBST(vals));
      setElements(vals);
    }
  };

  useEffect(() => {
    initializeData(topic);
  }, [topic]);

  const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

  const loadBSTPreset = (mode: 'balanced' | 'skewed') => {
    const vals = mode === 'balanced' ? [20, 10, 30, 5, 15, 25, 35] : [10, 20, 30, 40];
    setBstRoot(buildBST(vals));
    setElements(vals);
    setTraversalOutput([]);
    setHighlightBSTVal(null);
    setActiveStep(
      mode === 'balanced'
        ? 'Loaded balanced BST — height O(log N)'
        : 'Loaded skewed BST — degrades to O(N)'
    );
  };

  const runTraversal = async (order: 'inorder' | 'preorder' | 'postorder') => {
    if (!bstRoot) return;
    const seq = traverseBST(bstRoot, order);
    setTraversalOutput([]);
    setActiveStep(`Running ${order} traversal...`);
    for (let i = 0; i < seq.length; i++) {
      setHighlightBSTVal(seq[i]);
      setTraversalOutput(seq.slice(0, i + 1));
      await delay(500);
    }
    setHighlightBSTVal(null);
    setActiveStep(`Completed ${order}: [${seq.join(', ')}]`);
  };

  const handleInsert = async () => {
    const val = parseInt(inputValue, 10);
    if (Number.isNaN(val)) return;
    setInputValue('');
    setTraversalOutput([]);

    if (topic === 'array') {
      if (elements.length >= 8) return setActiveStep('Max 8 elements for display.');
      setHighlightIdx(elements.length);
      await delay(400);
      setElements((p) => [...p, val]);
      setHighlightIdx(null);
      setActiveStep(`Inserted ${val} at index ${elements.length}`);
    } else if (topic === 'stack') {
      if (elements.length >= 6) return setActiveStep('Stack overflow (max 6).');
      setElements((p) => [...p, val]);
      setActiveStep(`Pushed ${val} onto top.`);
    } else if (topic === 'queue') {
      if (elements.length >= 6) return setActiveStep('Queue full (max 6).');
      setElements((p) => [...p, val]);
      setActiveStep(`Enqueued ${val} at rear.`);
    } else if (topic === 'linkedlist') {
      if (elements.length >= 6) return setActiveStep('Max 6 nodes for display.');
      setElements((p) => [val, ...p]);
      setHighlightIdx(0);
      await delay(400);
      setHighlightIdx(null);
      setActiveStep(`Inserted ${val} at Head.`);
    } else {
      if (elements.includes(val)) return setActiveStep(`${val} already exists.`);
      let cur = bstRoot;
      while (cur) {
        setHighlightBSTVal(cur.value);
        setActiveStep(val < cur.value ? `${val} < ${cur.value} → left` : `${val} > ${cur.value} → right`);
        await delay(550);
        cur = val < cur.value ? cur.left : cur.right;
      }
      setBstRoot((prev) => insertBST(prev, val));
      setElements((prev) => [...prev, val]);
      setHighlightBSTVal(val);
      setActiveStep(`Inserted ${val}.`);
      await delay(450);
      setHighlightBSTVal(null);
    }
  };

  const handleDelete = async () => {
    if (elements.length === 0) return setActiveStep('Empty structure.');
    setTraversalOutput([]);
    if (topic === 'array') {
      const idx = inputValue ? parseInt(inputValue, 10) : elements.length - 1;
      setInputValue('');
      if (Number.isNaN(idx) || idx < 0 || idx >= elements.length) return setActiveStep('Invalid index.');
      setHighlightIdx(idx);
      await delay(400);
      setElements((p) => p.filter((_, i) => i !== idx));
      setHighlightIdx(null);
      setActiveStep(`Removed index ${idx}.`);
    } else if (topic === 'stack') {
      const v = elements[elements.length - 1];
      setElements((p) => p.slice(0, -1));
      setActiveStep(`Popped ${v}.`);
    } else if (topic === 'queue' || topic === 'linkedlist') {
      const v = elements[0];
      setElements((p) => p.slice(1));
      setActiveStep(topic === 'queue' ? `Dequeued ${v}.` : `Removed Head ${v}.`);
    } else {
      setBstRoot(null);
      setElements([]);
      setHighlightBSTVal(null);
      setActiveStep('Cleared BST.');
    }
  };

  const handleSearch = async () => {
    const val = parseInt(inputValue, 10);
    if (Number.isNaN(val)) return;
    setInputValue('');
    if (topic !== 'bst') {
      for (let i = 0; i < elements.length; i++) {
        setHighlightIdx(i);
        setActiveStep(`Inspecting index ${i}: ${elements[i]}`);
        await delay(480);
        if (elements[i] === val) return setActiveStep(`Found ${val} at index ${i}.`);
      }
      setHighlightIdx(null);
      setActiveStep(`${val} not found.`);
    } else {
      let cur = bstRoot;
      while (cur) {
        setHighlightBSTVal(cur.value);
        setActiveStep(`Comparing ${val} with ${cur.value}...`);
        await delay(550);
        if (val === cur.value) return setActiveStep(`Found node ${val}.`);
        cur = val < cur.value ? cur.left : cur.right;
      }
      setHighlightBSTVal(null);
      setActiveStep(`${val} not found.`);
    }
  };

  const positionedBST = topic === 'bst' ? layoutBST(bstRoot) : null;

  const renderBSTSvg = (node: PositionedNode | null): React.ReactNode => {
    if (!node) return null;
    const active = highlightBSTVal === node.value;
    return (
      <g key={node.value}>
        {node.leftPos && (
          <>
            <line x1={node.x} y1={node.y} x2={node.leftPos.x} y2={node.leftPos.y} stroke="#c7c2b6" strokeWidth="1.5" />
            {renderBSTSvg(node.leftPos)}
          </>
        )}
        {node.rightPos && (
          <>
            <line x1={node.x} y1={node.y} x2={node.rightPos.x} y2={node.rightPos.y} stroke="#c7c2b6" strokeWidth="1.5" />
            {renderBSTSvg(node.rightPos)}
          </>
        )}
        <circle
          cx={node.x}
          cy={node.y}
          r="18"
          fill={active ? '#1b365d' : '#ffffff'}
          stroke={active ? '#1b365d' : '#5c3d2e'}
          strokeWidth="2"
        />
        <text
          x={node.x}
          y={node.y + 4}
          textAnchor="middle"
          fill={active ? '#ffffff' : '#18181b'}
          fontSize="11"
          fontFamily="IBM Plex Mono, monospace"
          fontWeight="600"
        >
          {node.value}
        </text>
      </g>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f4ef] pb-16">
      <Header />

      <main className="flex-1 w-full max-w-6xl mx-auto px-5 md:px-8 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 pb-6 rule-b">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#5c3d2e] font-semibold">
              Lab 03 · Computer Science
            </div>
            <h1 className="font-serif-display text-3xl sm:text-4xl text-[#18181b]">
              Data Structures &amp; Algorithms
            </h1>
            <p className="text-sm text-[#4a4a50]">
              Animate operations, compare balanced vs. skewed BSTs, and trace depth-first traversals.
            </p>
          </div>
          <button
            onClick={() => {
              setAnswers({});
              setQuizResult(null);
              setQuizMode(true);
            }}
            className="px-4 py-2 text-xs font-medium bg-[#1b365d] hover:bg-[#132744] text-white rounded-sm cursor-pointer shrink-0"
          >
            Take Quiz
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 rule-b border-[#d8d4ca] overflow-x-auto">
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
              className={`pb-3 text-sm border-b-2 whitespace-nowrap cursor-pointer ${
                topic === tab.id
                  ? 'border-[#5c3d2e] text-[#18181b] font-semibold'
                  : 'border-transparent text-[#71717a] hover:text-[#18181b]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-5">
            <div className="sheet relative min-h-[350px] p-6 bg-white flex flex-col items-center justify-center overflow-x-auto">
              {topic !== 'bst' ? (
                <div
                  className={`flex gap-3 items-center justify-center ${
                    topic === 'stack'
                      ? 'flex-col-reverse justify-end w-36 min-h-[250px] border-x border-b border-[#18181b] px-4 pb-3 bg-[#faf9f5]'
                      : 'flex-wrap'
                  }`}
                >
                  {elements.map((el, idx) => {
                    const active = idx === highlightIdx;
                    return (
                      <div key={`${el}-${idx}`} className="flex items-center">
                        <div
                          className={`w-14 h-12 rounded-sm border flex flex-col items-center justify-center font-mono-tech transition-colors ${
                            active
                              ? 'bg-[#1b365d] border-[#1b365d] text-white'
                              : 'bg-[#faf9f5] border-[#a8a29e] text-[#18181b]'
                          }`}
                        >
                          <span className="text-xs font-semibold">{el}</span>
                          <span className={`text-[9px] ${active ? 'text-slate-200' : 'text-[#71717a]'}`}>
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
                          <ArrowRight className="w-4 h-4 text-[#71717a] mx-1" />
                        )}
                      </div>
                    );
                  })}
                  {elements.length === 0 && (
                    <span className="font-mono-tech text-xs text-[#71717a]">Empty</span>
                  )}
                </div>
              ) : (
                <svg viewBox="0 0 600 290" className="w-full h-[290px]">
                  {positionedBST ? (
                    renderBSTSvg(positionedBST)
                  ) : (
                    <text x="300" y="145" textAnchor="middle" fill="#71717a" fontSize="12" fontFamily="IBM Plex Mono, monospace">
                      BST is empty — insert a number or load a preset
                    </text>
                  )}
                </svg>
              )}

              <div className="w-full mt-4 pt-3 rule-t border-[#e7e4dc] flex items-center justify-between font-mono-tech text-[11px] text-[#4a4a50]">
                <span>{activeStep}</span>
                <button
                  onClick={() => initializeData(topic)}
                  className="flex items-center gap-1 text-[#71717a] hover:text-[#18181b] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              </div>
            </div>

            {/* BST Traversals & Presets */}
            {topic === 'bst' && (
              <div className="sheet-subtle p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="font-mono-tech text-[10px] uppercase text-[#71717a] self-center mr-1">
                      Traverse:
                    </span>
                    {(['inorder', 'preorder', 'postorder'] as const).map((ord) => (
                      <button
                        key={ord}
                        onClick={() => runTraversal(ord)}
                        className="px-2.5 py-1 text-[11px] font-mono-tech bg-white border border-[#c7c2b6] hover:border-[#1b365d] rounded-sm cursor-pointer"
                      >
                        {ord}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => loadBSTPreset('balanced')}
                      className="px-2.5 py-1 text-[11px] font-mono-tech bg-white border border-[#c7c2b6] hover:border-[#265947] text-[#265947] rounded-sm cursor-pointer"
                    >
                      Balanced
                    </button>
                    <button
                      onClick={() => loadBSTPreset('skewed')}
                      className="px-2.5 py-1 text-[11px] font-mono-tech bg-white border border-[#c7c2b6] hover:border-[#9c4221] text-[#9c4221] rounded-sm cursor-pointer"
                    >
                      Skewed
                    </button>
                  </div>
                </div>
                {traversalOutput.length > 0 && (
                  <div className="font-mono-tech text-xs text-[#1b365d]">
                    Output: [{traversalOutput.join(' → ')}]
                  </div>
                )}
              </div>
            )}

            {/* Controls */}
            <div className="sheet p-4 flex flex-wrap items-center gap-2.5">
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleInsert()}
                placeholder={topic === 'array' ? 'Value (or index for delete)' : 'Integer value'}
                className="flex-1 min-w-[160px] px-3 py-2 text-xs font-mono-tech bg-[#faf9f5] border border-[#c7c2b6] rounded-sm focus:outline-none focus:border-[#1b365d]"
              />
              <button
                onClick={handleInsert}
                className="px-4 py-2 text-xs font-medium bg-[#1b365d] hover:bg-[#132744] text-white rounded-sm cursor-pointer"
              >
                Insert
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 text-xs font-medium bg-white border border-[#c7c2b6] hover:bg-[#f6f4ef] text-[#9c4221] rounded-sm cursor-pointer"
              >
                {topic === 'bst' ? 'Clear' : 'Delete'}
              </button>
              <button
                onClick={handleSearch}
                className="px-4 py-2 text-xs font-medium bg-white border border-[#c7c2b6] hover:bg-[#f6f4ef] text-[#18181b] rounded-sm cursor-pointer"
              >
                Search
              </button>
            </div>

            {/* Big-O Complexity Table */}
            <div className="sheet p-6 space-y-3">
              <h2 className="font-serif-display text-lg text-[#18181b] rule-b border-[#e7e4dc] pb-2">
                Time &amp; Space Complexity Reference
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono-tech">
                  <thead>
                    <tr className="text-[10px] uppercase text-[#71717a] rule-b border-[#d8d4ca]">
                      <th className="py-2 pr-3">Structure</th>
                      <th className="py-2 pr-3">Access</th>
                      <th className="py-2 pr-3">Search</th>
                      <th className="py-2 pr-3">Insert</th>
                      <th className="py-2 pr-3">Delete</th>
                      <th className="py-2">Space</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e7e4dc]">
                    {COMPLEXITY_TABLE.map((row) => (
                      <tr
                        key={row.key}
                        className={row.key === topic ? 'bg-[#f1ede3] font-semibold text-[#18181b]' : 'text-[#4a4a50]'}
                      >
                        <td className="py-2 pr-3">{row.structure}</td>
                        <td className="py-2 pr-3">{row.access}</td>
                        <td className="py-2 pr-3">{row.search}</td>
                        <td className="py-2 pr-3">{row.insert}</td>
                        <td className="py-2 pr-3">{row.delete}</td>
                        <td className="py-2">{row.space}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-[#71717a]">
                * Appending/removing at the end of a dynamic array is O(1) amortized; arbitrary middle operations shift elements in O(N).
              </p>
            </div>
          </div>

          {/* Right Panel */}
          <div className="lg:col-span-4">
            {!quizMode ? (
              <div className="sheet p-6 space-y-4">
                <h2 className="font-serif-display text-xl text-[#18181b] rule-b border-[#e7e4dc] pb-3">
                  Operation Notes
                </h2>
                <p className="text-xs text-[#4a4a50] leading-relaxed">
                  Run an operation or traversal, then inspect its conceptual summary and complexity trade-offs.
                </p>
                <button
                  onClick={() => setAnalysisNote(generateExplanation(topic, activeStep))}
                  className="w-full py-2 text-xs font-medium bg-[#1b365d] hover:bg-[#132744] text-white rounded-sm cursor-pointer"
                >
                  Summarize Active Structure
                </button>
                {analysisNote && (
                  <div className="border-l-2 border-[#5c3d2e] pl-3.5 py-1 text-xs text-[#3f3f46] whitespace-pre-line leading-relaxed">
                    {analysisNote}
                  </div>
                )}
              </div>
            ) : (
              <div className="sheet p-6 space-y-5">
                <div className="flex items-baseline justify-between rule-b border-[#e7e4dc] pb-3">
                  <h2 className="font-serif-display text-xl text-[#18181b]">Algorithms Quiz</h2>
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
                              className={`text-left px-3 py-2 text-xs rounded-sm border cursor-pointer ${
                                answers[q.id] === opt
                                  ? 'bg-[#f4efeb] border-[#5c3d2e] text-[#18181b] font-medium'
                                  : 'bg-white border-[#d8d4ca] text-[#4a4a50]'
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
                      <div className="font-mono-tech text-xs text-[#5c3d2e]">
                        +{quizResult.xp_gained} XP {quizResult.passed ? '· Passed' : '· Review recommended'}
                      </div>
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
                          <div className="text-[#5c3d2e] font-mono-tech text-[11px]">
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
                      setQuizResult(submitQuizAttempt('ds-visualizer', answers));
                    }
                  }}
                  className="w-full py-2.5 text-xs font-medium bg-[#5c3d2e] hover:bg-[#472e22] text-white rounded-sm cursor-pointer"
                >
                  {quizResult ? 'Retake Quiz' : 'Submit Answers'}
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <AITutorPanel />
    </div>
  );
}
