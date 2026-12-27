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
import { Play, Pause, RotateCcw, CheckCircle2, AlertCircle, BookmarkPlus } from 'lucide-react';

type Experiment = 'projectile' | 'pendulum' | 'freefall';

interface Snapshot {
  id: number;
  experiment: Experiment;
  velocity: number;
  angle: number;
  mass: number;
  gravity: number;
  metricLabel: string;
  metricValue: string;
  timeValue: string;
}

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

  const [snapshots, setSnapshots] = useState<Snapshot[]>([]);
  const [tutorQuestion, setTutorQuestion] = useState(
    'Why does maximum horizontal range occur at 45 degrees?'
  );
  const [tutorAnswer, setTutorAnswer] = useState('');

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

  const projRange = (velocity * velocity * Math.sin((2 * angle * Math.PI) / 180)) / gravity;
  const projPeak = (velocity * velocity * Math.pow(Math.sin((angle * Math.PI) / 180), 2)) / (2 * gravity);
  const projTime = (2 * velocity * Math.sin((angle * Math.PI) / 180)) / gravity;
  const pendLength = Math.max(2, velocity / 3);
  const pendPeriod = 2 * Math.PI * Math.sqrt(pendLength / gravity);
  const fallTime = Math.sqrt(200 / gravity);
  const fallSpeed = gravity * fallTime;

  const simData = useMemo(() => {
    const data: Array<{ time: number; distance: number; altitude: number; velocity: number }> = [];
    if (experiment === 'projectile') {
      const rad = (angle * Math.PI) / 180;
      const total = Math.max(0.5, projTime);
      const step = total / 30;
      for (let i = 0; i <= 30; i++) {
        const t = Math.min(i * step, total);
        const vx = velocity * Math.cos(rad);
        const vy = velocity * Math.sin(rad) - gravity * t;
        data.push({
          time: Number(t.toFixed(2)),
          distance: Number((vx * t).toFixed(1)),
          altitude: Number(Math.max(0, velocity * Math.sin(rad) * t - 0.5 * gravity * t * t).toFixed(1)),
          velocity: Number(Math.sqrt(vx * vx + vy * vy).toFixed(1)),
        });
      }
    } else if (experiment === 'pendulum') {
      const total = pendPeriod * 2;
      const step = total / 40;
      const omega = Math.sqrt(gravity / pendLength);
      const rad0 = (angle * Math.PI) / 180;
      for (let i = 0; i <= 40; i++) {
        const t = i * step;
        const theta = rad0 * Math.cos(omega * t);
        data.push({
          time: Number(t.toFixed(2)),
          distance: Number((pendLength * Math.sin(theta)).toFixed(2)),
          altitude: Number((pendLength - pendLength * Math.cos(theta)).toFixed(2)),
          velocity: Number(Math.abs(pendLength * omega * rad0 * Math.sin(omega * t)).toFixed(2)),
        });
      }
    } else {
      const step = fallTime / 30;
      for (let i = 0; i <= 30; i++) {
        const t = Math.min(i * step, fallTime);
        data.push({
          time: Number(t.toFixed(2)),
          distance: 0,
          altitude: Number(Math.max(0, 100 - 0.5 * gravity * t * t).toFixed(1)),
          velocity: Number((gravity * t).toFixed(1)),
        });
      }
    }
    return data;
  }, [experiment, velocity, angle, gravity, projTime, pendLength, pendPeriod, fallTime]);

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
          const maxT =
            experiment === 'projectile'
              ? projTime
              : experiment === 'pendulum'
              ? pendPeriod * 2
              : fallTime;
          if (next >= maxT) {
            setIsSimulating(false);
            return maxT;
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
  }, [isSimulating, experiment, projTime, pendPeriod, fallTime]);

  const ballPos = (() => {
    if (experiment === 'projectile') {
      const rad = (angle * Math.PI) / 180;
      const x = velocity * Math.cos(rad) * simTime;
      const y = Math.max(0, velocity * Math.sin(rad) * simTime - 0.5 * gravity * simTime * simTime);
      return { x: Math.min(620, 56 + x * 6.5), y: Math.max(36, 300 - y * 6.5) };
    }
    if (experiment === 'pendulum') {
      const omega = Math.sqrt(gravity / pendLength);
      const theta = ((angle * Math.PI) / 180) * Math.cos(omega * simTime);
      return { x: 320 + Math.sin(theta) * 140, y: 55 + Math.cos(theta) * 140 };
    }
    const y = Math.max(0, 100 - 0.5 * gravity * simTime * simTime);
    return { x: 320, y: 55 + (100 - y) * 2.4 };
  })();

  const saveSnapshot = () => {
    const snap: Snapshot =
      experiment === 'projectile'
        ? {
            id: Date.now(),
            experiment,
            velocity,
            angle,
            mass,
            gravity,
            metricLabel: 'Range / Peak',
            metricValue: `${projRange.toFixed(1)} m / ${projPeak.toFixed(1)} m`,
            timeValue: `${projTime.toFixed(2)} s`,
          }
        : experiment === 'pendulum'
        ? {
            id: Date.now(),
            experiment,
            velocity: Number(pendLength.toFixed(1)),
            angle,
            mass,
            gravity,
            metricLabel: 'Length (L)',
            metricValue: `${pendLength.toFixed(1)} m`,
            timeValue: `T = ${pendPeriod.toFixed(2)} s`,
          }
        : {
            id: Date.now(),
            experiment,
            velocity: 0,
            angle: 0,
            mass,
            gravity,
            metricLabel: 'Impact Speed',
            metricValue: `${fallSpeed.toFixed(1)} m/s`,
            timeValue: `${fallTime.toFixed(2)} s`,
          };
    setSnapshots((prev) => [snap, ...prev].slice(0, 5));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f4ef] pb-16">
      <Header />

      <main className="flex-1 w-full max-w-6xl mx-auto px-5 md:px-8 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 pb-6 rule-b">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#234e70] font-semibold">
              Lab 02 · Classical Mechanics
            </div>
            <h1 className="font-serif-display text-3xl sm:text-4xl text-[#18181b]">
              Physics Lab Simulator
            </h1>
            <p className="text-sm text-[#4a4a50]">
              Adjust initial conditions, inspect live equations, and record runs for side-by-side comparison.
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
            { id: 'projectile', label: 'Projectile Motion' },
            { id: 'pendulum', label: 'Simple Pendulum' },
            { id: 'freefall', label: 'Free Fall (100 m)' },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setExperiment(tab.id)}
              className={`pb-3 text-sm border-b-2 whitespace-nowrap cursor-pointer transition-colors ${
                experiment === tab.id
                  ? 'border-[#234e70] text-[#18181b] font-semibold'
                  : 'border-transparent text-[#71717a] hover:text-[#18181b]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            {/* Simulation Canvas */}
            <div className="sheet overflow-hidden relative h-[340px] bg-white">
              <svg viewBox="0 0 640 340" className="w-full h-full">
                {[80, 140, 200, 260].map((y) => (
                  <line key={y} x1="24" y1={y} x2="616" y2={y} stroke="#ece8df" strokeDasharray="3 4" />
                ))}
                <line x1="24" y1="300" x2="616" y2="300" stroke="#71717a" strokeWidth="1.5" />

                {experiment === 'projectile' && (
                  <>
                    <path
                      d={`M 56 300 Q ${Math.min(600, 56 + projRange * 3.25)} ${Math.max(
                        20,
                        300 - projPeak * 13
                      )} ${Math.min(620, 56 + projRange * 6.5)} 300`}
                      fill="none"
                      stroke="#234e70"
                      strokeOpacity="0.4"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <circle cx="56" cy="300" r="6" fill="#18181b" />
                    <line
                      x1="56"
                      y1="300"
                      x2={56 + 24 * Math.cos((angle * Math.PI) / 180)}
                      y2={300 - 24 * Math.sin((angle * Math.PI) / 180)}
                      stroke="#234e70"
                      strokeWidth="3.5"
                    />
                    <circle cx={ballPos.x} cy={ballPos.y} r={Math.min(13, 6 + mass * 0.35)} fill="#1b365d" />
                  </>
                )}

                {experiment === 'pendulum' && (
                  <>
                    <line x1="260" y1="55" x2="380" y2="55" stroke="#18181b" strokeWidth="3" />
                    <line x1="320" y1="55" x2={ballPos.x} y2={ballPos.y} stroke="#52525b" strokeWidth="1.5" />
                    <circle cx={ballPos.x} cy={ballPos.y} r={Math.min(18, 10 + mass * 0.45)} fill="#5c3d2e" />
                  </>
                )}

                {experiment === 'freefall' && (
                  <>
                    <line x1="270" y1="55" x2="370" y2="55" stroke="#18181b" strokeWidth="3" />
                    <line x1="320" y1="55" x2="320" y2="300" stroke="#d8d4ca" strokeDasharray="3 4" />
                    <circle cx={ballPos.x} cy={ballPos.y} r={Math.min(16, 8 + mass * 0.4)} fill="#9c4221" />
                  </>
                )}
              </svg>

              <div className="absolute bottom-3 left-3 flex items-center gap-2">
                <button
                  onClick={() => setIsSimulating(!isSimulating)}
                  className="px-3.5 py-1.5 bg-[#1b365d] hover:bg-[#132744] text-white text-xs font-medium rounded-sm flex items-center gap-1.5 cursor-pointer"
                >
                  {isSimulating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isSimulating ? 'Pause' : 'Run'}
                </button>
                <button
                  onClick={resetSimulation}
                  className="p-1.5 bg-white border border-[#c7c2b6] hover:bg-[#f6f4ef] text-[#18181b] rounded-sm cursor-pointer"
                  title="Reset"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={saveSnapshot}
                  className="px-3 py-1.5 bg-white border border-[#c7c2b6] hover:bg-[#f6f4ef] text-[#18181b] text-xs font-medium rounded-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <BookmarkPlus className="w-3.5 h-3.5" />
                  Record Run
                </button>
              </div>

              <div className="absolute top-3 right-3 bg-[#faf9f5] border border-[#d8d4ca] px-3 py-1.5 rounded-sm font-mono-tech text-[11px] text-[#27272a]">
                t = {simTime.toFixed(2)} s · g = {gravity.toFixed(1)} m/s²
              </div>
            </div>

            {/* Live Equations Strip */}
            <div className="sheet-subtle p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono-tech text-xs">
              {experiment === 'projectile' && (
                <>
                  <div>
                    <div className="text-[10px] uppercase text-[#71717a]">Range R = v₀²sin(2θ)/g</div>
                    <div className="text-sm font-semibold text-[#18181b] mt-0.5">{projRange.toFixed(2)} m</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-[#71717a]">Peak H = v₀²sin²(θ)/(2g)</div>
                    <div className="text-sm font-semibold text-[#18181b] mt-0.5">{projPeak.toFixed(2)} m</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-[#71717a]">Flight T = 2v₀sin(θ)/g</div>
                    <div className="text-sm font-semibold text-[#18181b] mt-0.5">{projTime.toFixed(2)} s</div>
                  </div>
                </>
              )}
              {experiment === 'pendulum' && (
                <>
                  <div>
                    <div className="text-[10px] uppercase text-[#71717a]">Length L</div>
                    <div className="text-sm font-semibold text-[#18181b] mt-0.5">{pendLength.toFixed(2)} m</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-[#71717a]">Period T = 2π√(L/g)</div>
                    <div className="text-sm font-semibold text-[#18181b] mt-0.5">{pendPeriod.toFixed(2)} s</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-[#71717a]">Frequency f = 1/T</div>
                    <div className="text-sm font-semibold text-[#18181b] mt-0.5">{(1 / pendPeriod).toFixed(2)} Hz</div>
                  </div>
                </>
              )}
              {experiment === 'freefall' && (
                <>
                  <div>
                    <div className="text-[10px] uppercase text-[#71717a]">Drop Height h₀</div>
                    <div className="text-sm font-semibold text-[#18181b] mt-0.5">100.0 m</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-[#71717a]">Time t = √(2h₀/g)</div>
                    <div className="text-sm font-semibold text-[#18181b] mt-0.5">{fallTime.toFixed(2)} s</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-[#71717a]">Impact v = √(2gh₀)</div>
                    <div className="text-sm font-semibold text-[#18181b] mt-0.5">{fallSpeed.toFixed(2)} m/s</div>
                  </div>
                </>
              )}
            </div>

            {/* Sliders */}
            <div className="sheet p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif-display text-lg text-[#18181b]">Parameters</h2>
                <div className="flex gap-1.5">
                  {[
                    { label: 'Earth (9.8)', g: 9.8 },
                    { label: 'Moon (1.6)', g: 1.6 },
                    { label: 'Jupiter (24.8)', g: 24.8 },
                  ].map((p) => (
                    <button
                      key={p.label}
                      onClick={() => setGravity(p.g)}
                      className={`px-2.5 py-1 font-mono-tech text-[10px] rounded-sm border cursor-pointer ${
                        Math.abs(gravity - p.g) < 0.2
                          ? 'bg-[#1b365d] text-white border-[#1b365d]'
                          : 'bg-[#faf9f5] text-[#4a4a50] border-[#d8d4ca] hover:border-[#18181b]'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="space-y-2 block">
                  <span className="flex justify-between text-xs text-[#4a4a50]">
                    <span>{experiment === 'pendulum' ? 'Length Scale' : 'Initial Velocity (m/s)'}</span>
                    <span className="font-mono-tech text-[#18181b]">{velocity}</span>
                  </span>
                  <input type="range" min="5" max="40" value={velocity} onChange={(e) => setVelocity(parseFloat(e.target.value))} className="w-full lab-slider" />
                </label>

                <label className="space-y-2 block">
                  <span className="flex justify-between text-xs text-[#4a4a50]">
                    <span>Mass (kg)</span>
                    <span className="font-mono-tech text-[#18181b]">{mass}</span>
                  </span>
                  <input type="range" min="1" max="20" value={mass} onChange={(e) => setMass(parseFloat(e.target.value))} className="w-full lab-slider" />
                </label>

                <label className="space-y-2 block">
                  <span className="flex justify-between text-xs text-[#4a4a50]">
                    <span>{experiment === 'pendulum' ? 'Release Angle (°)' : 'Launch Angle (°)'}</span>
                    <span className="font-mono-tech text-[#18181b]">{angle}°</span>
                  </span>
                  <input type="range" min="10" max="85" value={angle} onChange={(e) => setAngle(parseFloat(e.target.value))} className="w-full lab-slider" />
                </label>

                <label className="space-y-2 block">
                  <span className="flex justify-between text-xs text-[#4a4a50]">
                    <span>Gravity (m/s²)</span>
                    <span className="font-mono-tech text-[#18181b]">{gravity.toFixed(1)}</span>
                  </span>
                  <input type="range" min="1.6" max="25" step="0.1" value={gravity} onChange={(e) => setGravity(parseFloat(e.target.value))} className="w-full lab-slider" />
                </label>
              </div>
            </div>

            {/* Kinematics Chart */}
            <div className="sheet p-6 space-y-4">
              <h2 className="font-serif-display text-lg text-[#18181b]">
                Kinematics Plot (Time Series)
              </h2>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={simData}>
                    <CartesianGrid strokeDasharray="3 4" stroke="#e7e4dc" />
                    <XAxis dataKey="time" stroke="#71717a" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#71717a" tick={{ fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#ffffff',
                        borderColor: '#c7c2b6',
                        borderRadius: '2px',
                        fontSize: '12px',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Line type="monotone" dataKey="altitude" stroke="#1b365d" name="Altitude (m)" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="velocity" stroke="#9c4221" name="Velocity (m/s)" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="distance" stroke="#265947" name="Distance (m)" strokeWidth={1.75} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recorded Experiment Runs */}
            {snapshots.length > 0 && (
              <div className="sheet p-6 space-y-3">
                <div className="flex justify-between items-baseline rule-b border-[#e7e4dc] pb-2">
                  <h2 className="font-serif-display text-lg text-[#18181b]">Recorded Runs</h2>
                  <button
                    onClick={() => setSnapshots([])}
                    className="font-mono-tech text-[11px] text-[#71717a] hover:text-[#18181b] cursor-pointer"
                  >
                    Clear table
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono-tech">
                    <thead>
                      <tr className="text-[10px] uppercase text-[#71717a] rule-b border-[#d8d4ca]">
                        <th className="py-2 pr-3">Experiment</th>
                        <th className="py-2 pr-3">v₀ / L</th>
                        <th className="py-2 pr-3">θ</th>
                        <th className="py-2 pr-3">g</th>
                        <th className="py-2 pr-3">Result</th>
                        <th className="py-2">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e7e4dc] text-[#27272a]">
                      {snapshots.map((s) => (
                        <tr key={s.id}>
                          <td className="py-2 pr-3 capitalize">{s.experiment}</td>
                          <td className="py-2 pr-3">{s.velocity}</td>
                          <td className="py-2 pr-3">{s.angle}°</td>
                          <td className="py-2 pr-3">{s.gravity.toFixed(1)}</td>
                          <td className="py-2 pr-3">{s.metricValue}</td>
                          <td className="py-2">{s.timeValue}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Right: Tutor Notes or Quiz */}
          <div className="lg:col-span-4">
            {!quizMode ? (
              <div className="sheet p-6 space-y-4">
                <h2 className="font-serif-display text-xl text-[#18181b] rule-b border-[#e7e4dc] pb-3">
                  Concept Notes
                </h2>
                <div className="space-y-2">
                  {[
                    'Why does launch angle peak range at 45°?',
                    'Does pendulum mass affect its period?',
                    'How does gravity affect free fall acceleration?',
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => setTutorQuestion(prompt)}
                      className="w-full text-left px-3 py-2 text-xs rounded-sm border border-[#e7e4dc] bg-[#faf9f5] hover:border-[#1b365d] text-[#3f3f46] cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
                <textarea
                  value={tutorQuestion}
                  onChange={(e) => setTutorQuestion(e.target.value)}
                  className="w-full h-20 p-2.5 text-xs bg-white border border-[#c7c2b6] rounded-sm focus:outline-none focus:border-[#1b365d] resize-none"
                />
                <button
                  onClick={() => setTutorAnswer(generateExplanation(`${experiment} ${tutorQuestion}`))}
                  className="w-full py-2 text-xs font-medium bg-[#1b365d] hover:bg-[#132744] text-white rounded-sm cursor-pointer"
                >
                  Explain Concept
                </button>
                {tutorAnswer && (
                  <div className="border-l-2 border-[#234e70] pl-3.5 py-1 text-xs text-[#3f3f46] whitespace-pre-line leading-relaxed">
                    {tutorAnswer}
                  </div>
                )}
              </div>
            ) : (
              <div className="sheet p-6 space-y-5">
                <div className="flex items-baseline justify-between rule-b border-[#e7e4dc] pb-3">
                  <h2 className="font-serif-display text-xl text-[#18181b]">Mechanics Quiz</h2>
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
                                  ? 'bg-[#edf2f7] border-[#234e70] text-[#18181b] font-medium'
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
                      <div className="font-mono-tech text-xs text-[#234e70]">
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
                          <div className="text-[#234e70] font-mono-tech text-[11px]">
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
                      setQuizResult(submitQuizAttempt('physics-lab', answers));
                    }
                  }}
                  className="w-full py-2.5 text-xs font-medium bg-[#234e70] hover:bg-[#193952] text-white rounded-sm cursor-pointer"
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
