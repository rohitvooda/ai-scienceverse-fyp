'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';
import { generateTutorReply } from '@/lib/scienceverseData';
import { Send, Volume2, VolumeX, Mic, MicOff, X, BookOpen } from 'lucide-react';

export default function AITutorPanel() {
  const { currentCourseCode } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    {
      role: 'assistant',
      content:
        'Lab Tutor ready. Ask a direct question about organelles, classical mechanics formulas, or data structure complexity.',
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
          setInput(event.results[0][0].transcript);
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
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-5 right-5 z-40 px-4 py-2.5 bg-[#1b365d] hover:bg-[#132744] text-white text-xs font-medium tracking-wide rounded-sm shadow-md flex items-center gap-2 cursor-pointer transition-colors"
        >
          <BookOpen className="w-3.5 h-3.5" />
          Lab Tutor
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-5 right-5 w-[370px] max-w-[calc(100vw-32px)] h-[490px] max-h-[calc(100vh-96px)] z-50 bg-white border border-[#c7c2b6] rounded-sm shadow-xl flex flex-col overflow-hidden">
          <div className="px-4 py-3 bg-[#1b365d] text-white flex items-center justify-between">
            <div>
              <div className="font-serif-display text-base leading-tight">Lab Tutor</div>
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-slate-300 mt-0.5">
                {currentCourseCode ? currentCourseCode.replace('-', ' ') : 'General Reference'}
              </div>
            </div>
            <button
              onClick={() => {
                stopSpeaking();
                setIsOpen(false);
              }}
              className="p-1 text-slate-200 hover:text-white cursor-pointer"
              aria-label="Close Lab Tutor"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#f6f4ef]">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col max-w-[90%] ${
                  m.role === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                }`}
              >
                <div
                  className={`px-3 py-2 text-[13px] leading-relaxed whitespace-pre-line rounded-sm border ${
                    m.role === 'user'
                      ? 'bg-[#1b365d] text-white border-[#1b365d]'
                      : 'bg-white text-[#18181b] border-[#d8d4ca]'
                  }`}
                >
                  {m.content}
                </div>
                {m.role === 'assistant' && (
                  <div className="flex items-center gap-3 mt-1 px-0.5">
                    <button
                      onClick={() => speakText(m.content)}
                      className="font-mono-tech text-[10px] text-[#71717a] hover:text-[#1b365d] flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" />
                      Read aloud
                    </button>
                    {isReading && (
                      <button
                        onClick={stopSpeaking}
                        className="font-mono-tech text-[10px] text-[#9c4221] flex items-center gap-1 cursor-pointer"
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

          <form
            onSubmit={handleSend}
            className="p-2.5 bg-white border-t border-[#d8d4ca] flex items-center gap-2"
          >
            <button
              type="button"
              onClick={() => {
                if (isSpeechListening) {
                  recognitionRef.current?.stop();
                } else if (recognitionRef.current) {
                  recognitionRef.current.start();
                } else {
                  alert('Speech recognition requires Chrome or Edge.');
                }
              }}
              className={`p-2 rounded-sm border cursor-pointer ${
                isSpeechListening
                  ? 'bg-[#9c4221] text-white border-[#9c4221]'
                  : 'bg-[#f6f4ef] text-[#4a4a50] border-[#d8d4ca] hover:border-[#1b365d]'
              }`}
              title="Voice input"
            >
              {isSpeechListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isSpeechListening ? 'Listening...' : 'Ask a question...'}
              className="flex-1 px-3 py-2 text-xs bg-[#faf9f5] border border-[#d8d4ca] rounded-sm text-[#18181b] placeholder-[#8c8c94] focus:outline-none focus:border-[#1b365d]"
              disabled={isSpeechListening}
            />
            <button
              type="submit"
              className="p-2 bg-[#1b365d] hover:bg-[#132744] text-white rounded-sm cursor-pointer"
              aria-label="Send"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
