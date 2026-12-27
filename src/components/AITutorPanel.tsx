'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';
import { generateTutorReply } from '@/lib/scienceverseData';
import {
  Send,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  X,
  Sparkles,
} from 'lucide-react';

export default function AITutorPanel() {
  const { currentCourseCode } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    {
      role: 'assistant',
      content:
        "Hello! I'm the built-in AI ScienceVerse Tutor. Ask me about cell organelles, projectile motion, pendulum periods, free fall, or data structures — no login required.",
    },
  ]);
  const [input, setInput] = useState('');
  const [isReading, setIsReading] = useState(false);
  const [isSpeechListening, setIsSpeechListening] = useState(false);

  const synthRef = useRef<SpeechSynthesis | null>(null);
  const recognitionRef = useRef<any>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      synthRef.current = window.speechSynthesis;
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';
        recognition.onstart = () => setIsSpeechListening(true);
        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInput(transcript);
        };
        recognition.onerror = () => setIsSpeechListening(false);
        recognition.onend = () => setIsSpeechListening(false);
        recognitionRef.current = recognition;
      }
    }
    return () => {
      if (synthRef.current && synthRef.current.speaking) {
        synthRef.current.cancel();
      }
    };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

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

  const startListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.start();
    } else {
      alert('Speech recognition is not supported in this browser. Try Chrome or Edge.');
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    const reply = generateTutorReply(userMessage, currentCourseCode);
    setMessages((prev) => [
      ...prev,
      { role: 'user', content: userMessage },
      { role: 'assistant', content: reply },
    ]);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 px-4 py-3 rounded-full bg-slate-900 hover:bg-blue-700 text-white shadow-lg shadow-slate-900/20 transition-all flex items-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span className="font-space font-semibold text-sm">AI Study Tutor</span>
        </button>
      )}

      {/* Drawer */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-[380px] max-w-[calc(100vw-32px)] h-[520px] max-h-[calc(100vh-100px)] z-50 bg-white rounded-2xl border border-slate-200 shadow-2xl shadow-slate-900/15 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="px-4 py-3.5 bg-slate-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="font-space font-semibold text-sm leading-tight">
                  AI Study Tutor
                </h3>
                <p className="text-[11px] text-slate-300 capitalize">
                  {currentCourseCode ? currentCourseCode.replace('-', ' ') : 'General STEM'}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                stopSpeaking();
                setIsOpen(false);
              }}
              className="p-1.5 rounded-lg hover:bg-white/15 text-slate-200 transition-colors cursor-pointer"
              aria-label="Close AI Tutor"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col max-w-[88%] ${
                  m.role === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                }`}
              >
                <div
                  className={`px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed whitespace-pre-line ${
                    m.role === 'user'
                      ? 'bg-slate-900 text-white rounded-br-sm'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm shadow-xs'
                  }`}
                >
                  {m.content}
                </div>
                {m.role === 'assistant' && (
                  <div className="flex items-center gap-2 mt-1 px-1">
                    <button
                      onClick={() => speakText(m.content)}
                      className="text-[11px] text-slate-500 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" />
                      Read
                    </button>
                    {isReading && (
                      <button
                        onClick={stopSpeaking}
                        className="text-[11px] text-rose-600 hover:text-rose-700 flex items-center gap-1 cursor-pointer"
                      >
                        <VolumeX className="w-3 h-3" />
                        Stop
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSend}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            {isSpeechListening ? (
              <button
                type="button"
                onClick={stopListening}
                className="p-2.5 rounded-xl bg-rose-600 text-white animate-pulse cursor-pointer"
                title="Stop listening"
              >
                <MicOff className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={startListening}
                className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                title="Speak question"
              >
                <Mic className="w-4 h-4" />
              </button>
            )}
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isSpeechListening ? 'Listening...' : 'Ask a STEM question...'}
              className="flex-1 px-3 py-2 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
              disabled={isSpeechListening}
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-blue-700 text-white transition-colors cursor-pointer"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
