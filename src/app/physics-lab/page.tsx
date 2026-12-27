'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useStore, type QuizSubmissionResult } from '@/store/useStore';
import { QUIZ_BANK, generateExplanation } from '@/lib/scienceverseData';
import Header from '@/components/Header';
import AITutorPanel from '@/components/AITutorPanel';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import {
  Activity,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  Sliders,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

type Experiment = 'projectile' | 'pendulum' | 'freefall';

export default function PhysicsLabPage() {
  const { setCourse, submitQuizAttempt, hydrated, hydrate } = useStore();

  const [experiment, setExperiment] = useState<Experiment>('projectile');
  const [velocity, setVelocity] = useState(20);
  const [mass, setMass] = useState(5);
  const [angle, setAngle] = useState(45);
  const [gravity, setGravity] = useState(9.8);

  const [isSimulating, setIsSimulating] = useState(false);
  const [simTime, setSimTime] = useState(0);
  const requestRef = useRef<number | null>(null);
  const previousTimeRef = useRef<number | null>(null);

  const [tutorQuestion, setTutorQuestion] = useState(
    'Why does maximum horizontal range occur at 45 degrees?'
  );
  const [tutorAnswer, setTutorAnswer] = useState('');

  // Quiz state
  const [quizMode, setQuizMode] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [quizResult, setQuizResult] = useState<QuizSubmissionResult | null>(null);
  const quizQuestions = QUIZ_BANK['physics-lab'];

  useEffect(() => {
    if (!hydrated) hydrate();
    setCourse('physics-lab');
    return () => {
      setCourse(null);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [hydrated, hydrate, setCourse]);

  const resetSimulation = () => {
    setIsSimulating(false);
    setSimTime(0);
    previousTimeRef.current = null;
    if (requestRef.current) cancelAnimationFrame(requestRef.current);
  };

  useEffect(() => {
    resetSimulation();
  }, [experiment, velocity, mass, angle, gravity]);

  const simData = useMemo(() => {
    const data: Array<{ time: number; distance: number; altitude: number; velocity: number }> = [];
    const g = gravity;

    if (experiment === 'projectile') {
      const v0 = velocity;
      const rad = (angle * Math.PI) / 180;
      const totalTime = Math.max(0.5, (2 * v0 * Math.sin(rad)) / g);
      const step = totalTime / 30;
      for (let i = 0; i <= 30; i++) {
        const t = Math.min(i * step, totalTime);
        const x = v0 * Math.cos(rad) * t;
        const y = Math.max(0, v0 * Math.sin(rad) * t - 0.5 * g * t * t);
        const vx = v0 * Math.cos(rad);
        const vy = v0 * Math.sin(rad) - g * t;
        data.push({
          time: Number(t.toFixed(2)),
          distance: Number(x.toFixed(1)),
          altitude: Number(y.toFixed(1)),
          velocity: Number(Math.sqrt(vx * vx + vy * vy).toFixed(1)),
        });
      }
    } else if (experiment === 'pendulum') {
      const L = Math.max(2, velocity / 3);
      const period = 2 * Math.PI * Math.sqrt(L / g);
      const totalTime = period * 2;
      const step = totalTime / 40;
      const omega = Math.sqrt(g / L);
      const rad0 = (angle * Math.PI) / 180;
      for (let i = 0; i <= 40; i++) {
        const t = i * step;
        const theta = rad0 * Math.cos(omega * t);
        data.push({
          time: Number(t.toFixed(2)),
          distance: Number((L * Math.sin(theta)).toFixed(2)),
          altitude: Number((L - L * Math.cos(theta)).toFixed(2)),
          velocity: Number(Math.abs(L * omega * rad0 * Math.sin(omega * t)).toFixed(2)),
        });
      }
    } else {
      const h0 = 100;
      const totalTime = Math.sqrt((2 * h0) / g);
      const step = totalTime / 30;
      for (let i = 0; i <= 30; i++) {
        const t = Math.min(i * step, totalTime);
        data.push({
          time: Number(t.toFixed(2)),
          distance: 0,
          altitude: Number(Math.max(0, h0 - 0.5 * g * t * t).toFixed(1)),
          velocity: Number((g * t).toFixed(1)),
        });
      }
    }

    return data;
  }, [experiment, velocity, angle, gravity]);

  useEffect(() => {
    if (!isSimulating) {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      previousTimeRef.current = null;
      return;
    }

    const animate = (time: number) => {
      if (previousTimeRef.current !== null) {
        const delta = (time - previousTimeRef.current) / 1000;
        setSimTime((prev) => {
          const next = prev + delta * 1.5;
          let maxTime = 5;
          if (experiment === 'projectile') {
            const rad = (angle * Math.PI) / 180;
            maxTime = (2 * velocity * Math.sin(rad)) / gravity;
          } else if (experiment === 'pendulum') {
            const L = Math.max(2, velocity / 3);
            maxTime = 2 * Math.PI * Math.sqrt(L / gravity) * 2;
          } else {
            maxTime = Math.sqrt(200 / gravity);
          }

          if (next >= maxTime) {
            setIsSimulating(false);
            return maxTime;
          }
          return next;
        });
      }
      previousTimeRef.current = time;
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isSimulating, experiment, velocity, angle, gravity]);

  const ballPos = (() => {
    const t = simTime;
    const g = gravity;
    if (experiment === 'projectile') {
      const rad = (angle * Math.PI) / 180;
      const x = velocity * Math.cos(rad) * t;
      const y = Math.max(0, velocity * Math.sin(rad) * t - 0.5 * g * t * t);
      return {
        x: Math.min(620, 56 + x * 6.5),
        y: Math.max(36, 300 - y * 6.5),
      };
    }
    if (experiment === 'pendulum') {
      const L = Math.max(2, velocity / 3);
      const omega = Math.sqrt(g / L);
      const theta = ((angle * Math.PI) / 180) * Math.cos(omega * t);
      return {
        x: 320 + Math.sin(theta) * 140,
        y: 55 + Math.cos(theta) * 140,
      };
    }
    const y = Math.max(0, 100 - 0.5 * g * t * t);
    return {
      x: 320,
      y: 55 + (100 - y) * 2.4,
    };
  })();

  const handleAskTutor = () => {
    setTutorAnswer(generateExplanation(`${experiment} ${tutorQuestion}`));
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
    setQuizResult(submitQuizAttempt('physics-lab', answers));
  };

  const projRange =
    (velocity * velocity * Math.sin((2 * angle * Math.PI) / 180)) / gravity;
  const projPeak =
    (velocity * velocity * Math.pow(Math.sin((angle * Math.PI) / 180), 2)) / (2 * gravity);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 pb-14">
      <Header />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 uppercase tracking-wider">
              <Activity className="w-4 h-4" />
              Module 02 • Physics
            </div>
            <h1 className="font-space font-bold text-2xl sm:text-3xl text-slate-900">
              Physics Lab Simulator
            </h1>
            <p className="text-sm text-slate-600">
              Adjust velocity, mass, angle, and local gravity to explore real-time motion curves.
            </p>
          </div>

          <button
            onClick={startQuiz}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-600 hover:bg-sky-700 text-white flex items-center gap-1.5 cursor-pointer shadow-xs shrink-0"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Take Quiz
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-slate-200 overflow-x-auto">
          {([
            { id: 'projectile', label: 'Projectile Motion' },
            { id: 'pendulum', label: 'Simple Pendulum' },
            { id: 'freefall', label: 'Free Fall' },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setExperiment(tab.id)}
              className={`px-4 py-2.5 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                experiment === tab.id
                  ? 'border-sky-600 text-sky-700'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Visual Simulation + Controls + Graph */}
          <div className="lg:col-span-8 space-y-6">
            {/* Simulation Canvas */}
            <div className="academic-card overflow-hidden relative h-[350px] bg-gradient-to-b from-white to-slate-50">
              <svg viewBox="0 0 640 340" className="w-full h-full">
                {/* Subtle Grid */}
                {[80, 140, 200, 260].map((y) => (
                  <line
                    key={y}
                    x1="24"
                    y1={y}
                    x2="616"
                    y2={y}
                    stroke="#e2e8f0"
                    strokeDasharray="4 4"
                  />
                ))}
                {/* Ground */}
                <line x1="24" y1="300" x2="616" y2="300" stroke="#94a3b8" strokeWidth="2" />

                {experiment === 'projectile' && (
                  <>
                    <path
                      d={`M 56 300 Q ${Math.min(600, 56 + projRange * 3.25)} ${Math.max(
                        20,
                        300 - projPeak * 13
                      )} ${Math.min(620, 56 + projRange * 6.5)} 300`}
                      fill="none"
                      stroke="#0284c7"
                      strokeOpacity="0.35"
                      strokeWidth="2"
                      strokeDasharray="5 5"
                    />
                    <circle cx="56" cy="300" r="7" fill="#0f172a" />
                    <line
                      x1="56"
                      y1="300"
                      x2={56 + 26 * Math.cos((angle * Math.PI) / 180)}
                      y2={300 - 26 * Math.sin((angle * Math.PI) / 180)}
                      stroke="#0284c7"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <circle
                      cx={ballPos.x}
                      cy={ballPos.y}
                      r={Math.min(14, 6 + mass * 0.35)}
                      fill="#0284c7"
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                  </>
                )}

                {experiment === 'pendulum' && (
                  <>
                    <line x1="260" y1="55" x2="380" y2="55" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="320" cy="55" r="5" fill="#0f172a" />
                    <line x1="320" y1="55" x2={ballPos.x} y2={ballPos.y} stroke="#475569" strokeWidth="2" />
                    <circle
                      cx={ballPos.x}
                      cy={ballPos.y}
                      r={Math.min(20, 10 + mass * 0.5)}
                      fill="#4f46e5"
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                  </>
                )}

                {experiment === 'freefall' && (
                  <>
                    <line x1="270" y1="55" x2="370" y2="55" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
                    <line x1="320" y1="55" x2="320" y2="300" stroke="#cbd5e1" strokeDasharray="4 4" />
                    <circle
                      cx={ballPos.x}
                      cy={ballPos.y}
                      r={Math.min(18, 8 + mass * 0.45)}
                      fill="#e11d48"
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                  </>
                )}
              </svg>

              {/* Controls */}
              <div className="absolute bottom-3 left-3 flex items-center gap-2">
                <button
                  onClick={() => setIsSimulating(!isSimulating)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-sky-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  {isSimulating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isSimulating ? 'Pause' : 'Run Simulation'}
                </button>
                <button
                  onClick={resetSimulation}
                  className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer"
                  title="Reset"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Readout */}
              <div className="absolute top-3 right-3 bg-white/95 backdrop-blur border border-slate-200 rounded-xl px-3.5 py-2 text-[11px] font-mono text-slate-700 space-y-0.5">
                <div>Time: {simTime.toFixed(2)} s</div>
                <div>Gravity: {gravity.toFixed(1)} m/s²</div>
                {experiment === 'projectile' && (
                  <div>Est. Range: {projRange.toFixed(1)} m</div>
                )}
              </div>
            </div>

            {/* Sliders */}
            <div className="academic-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-space font-semibold text-sm text-slate-900 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-sky-700" />
                  Simulation Parameters
                </h2>
                <div className="flex gap-1.5">
                  {[
                    { label: 'Earth', g: 9.8 },
                    { label: 'Moon', g: 1.6 },
                    { label: 'Jupiter', g: 24.8 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      onClick={() => setGravity(preset.g)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border cursor-pointer transition-colors ${
                        Math.abs(gravity - preset.g) < 0.2
                          ? 'bg-sky-600 text-white border-sky-600'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-600 font-medium">
                      {experiment === 'pendulum' ? 'String Length Scale' : 'Initial Velocity (m/s)'}
                    </span>
                    <span className="font-mono font-semibold text-slate-900">{velocity}</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="40"
                    value={velocity}
                    onChange={(e) => setVelocity(parseFloat(e.target.value))}
                    className="w-full academic-slider"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-600 font-medium">Mass (kg)</span>
                    <span className="font-mono font-semibold text-slate-900">{mass}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    value={mass}
                    onChange={(e) => setMass(parseFloat(e.target.value))}
                    className="w-full academic-slider"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-600 font-medium">
                      {experiment === 'pendulum' ? 'Release Angle (°)' : 'Launch Angle (°)'}
                    </span>
                    <span className="font-mono font-semibold text-slate-900">{angle}°</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="85"
                    value={angle}
                    onChange={(e) => setAngle(parseFloat(e.target.value))}
                    className="w-full academic-slider"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-600 font-medium">Gravity (m/s²)</span>
                    <span className="font-mono font-semibold text-slate-900">{gravity.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="1.6"
                    max="25"
                    step="0.1"
                    value={gravity}
                    onChange={(e) => setGravity(parseFloat(e.target.value))}
                    className="w-full academic-slider"
                  />
                </div>
              </div>
            </div>

            {/* Graph */}
            <div className="academic-card p-6 space-y-4">
              <h2 className="font-space font-semibold text-sm text-slate-900">
                Kinematics Plot (Altitude, Velocity & Distance vs. Time)
              </h2>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={simData}>
                    <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" />
                    <XAxis
                      dataKey="time"
                      stroke="#64748b"
                      tick={{ fontSize: 11 }}
                      label={{ value: 'Time (s)', position: 'insideBottom', offset: -4, fill: '#64748b', fontSize: 11 }}
                    />
                    <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#ffffff',
                        borderColor: '#e2e8f0',
                        borderRadius: '10px',
                        fontSize: '12px',
                        color: '#0f172a',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Line type="monotone" dataKey="altitude" stroke="#0284c7" name="Altitude (m)" strokeWidth={2.5} dot={false} />
                    <Line type="monotone" dataKey="velocity" stroke="#e11d48" name="Velocity (m/s)" strokeWidth={2.5} dot={false} />
                    <Line type="monotone" dataKey="distance" stroke="#4f46e5" name="Distance (m)" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Right: Tutor / Quiz */}
          <div className="lg:col-span-4">
            {!quizMode ? (
              <div className="academic-card p-6 space-y-5">
                <h2 className="font-space font-bold text-lg text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                  <Sparkles className="w-4 h-4 text-sky-700" />
                  Physics Lab Tutor
                </h2>

                <div className="space-y-2">
                  <p className="text-xs text-slate-600">Select a prompt or enter your own question:</p>
                  {[
                    'Why does increasing launch angle peak range at 45°?',
                    'Does pendulum mass affect its period?',
                    'How does gravity affect free fall acceleration?',
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => setTutorQuestion(prompt)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-sky-50 hover:border-sky-200 text-left text-xs text-slate-700 transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                <textarea
                  value={tutorQuestion}
                  onChange={(e) => setTutorQuestion(e.target.value)}
                  className="w-full p-3 h-20 text-xs rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 resize-none"
                />

                <button
                  onClick={handleAskTutor}
                  className="w-full py-2.5 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-sky-700 text-white cursor-pointer transition-colors"
                >
                  Explain Concept
                </button>

                {tutorAnswer && (
                  <div className="bg-sky-50/70 border border-sky-200 rounded-xl p-4 space-y-1.5">
                    <div className="text-[11px] font-semibold text-sky-800 uppercase tracking-wider">
                      Explanation
                    </div>
                    <p className="text-xs text-slate-800 whitespace-pre-line leading-relaxed">
                      {tutorAnswer}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="academic-card p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h2 className="font-space font-bold text-lg text-slate-900 flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-sky-700" />
                    Physics Lab Quiz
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
                                    ? 'bg-sky-50 border-sky-600 text-sky-900'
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
                              <span className="font-semibold text-sky-700">{q.correct_answer}</span>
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
                      className="w-full py-2.5 rounded-xl text-xs font-semibold bg-sky-600 hover:bg-sky-700 text-white cursor-pointer"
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
