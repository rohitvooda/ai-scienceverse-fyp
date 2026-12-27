'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';
import { generateTutorReply } from '@/lib/scienceverseData';
import { Send, Volume2, VolumeX, Mic, MicOff, X, MessageCircle } from 'lucide-react';

export default function AITutorPanel() {
  const { currentCourseCode } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    {
      role: 'assistant',
      content: 'Hi! Ask me anything about Biology cells, Physics motion, or Data Structures.',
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
        recognition.onresult = (event: any) => setInput(event.results[0][0].transcript);
        recognition.onerror = () => setIsSpeechListening(false);
        recognition.onend = () => setIsSpeechListening(false);
        recognitionRef.current = recognition;
      }
    }
    return () => {
      if (synthRef.current?.speaking) synthRef.current.cancel();
    };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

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

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;
    const userMessage = input.trim();
    setInput('');
    setMessages((prev) => [
      ...prev,
      { role: 'user', content: userMessage },
      { role: 'assistant', content: generateTutorReply(userMessage, currentCourseCode) },
    ]);
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-5 right-5 z-40 px-4 py-2.5 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium rounded-full shadow-lg flex items-center gap-2 cursor-pointer transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Ask Tutor
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-5 right-5 w-[360px] max-w-[calc(100vw-32px)] h-[480px] max-h-[calc(100vh-96px)] z-50 bg-white border border-gray-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          <div className="px-4 py-3.5 bg-gray-900 text-white flex items-center justify-between">
            <div>
              <div className="font-semibold text-sm">Study Tutor</div>
              <div className="text-[11px] text-gray-300 capitalize">
                {currentCourseCode ? currentCourseCode.replace('-', ' ') : 'Biology, Physics & CS'}
              </div>
            </div>
            <button
              onClick={() => {
                stopSpeaking();
                setIsOpen(false);
              }}
              className="p-1 text-gray-300 hover:text-white cursor-pointer"
              aria-label="Close tutor"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col max-w-[88%] ${
                  m.role === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                }`}
              >
                <div
                  className={`px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line rounded-2xl ${
                    m.role === 'user'
                      ? 'bg-gray-900 text-white rounded-br-sm'
                      : 'bg-white text-gray-800 border border-gray-200 rounded-bl-sm'
                  }`}
                >
                  {m.content}
                </div>
                {m.role === 'assistant' && (
                  <div className="flex items-center gap-3 mt-1 px-1">
                    <button
                      onClick={() => speakText(m.content)}
                      className="text-[11px] text-gray-500 hover:text-gray-900 flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" /> Read
                    </button>
                    {isReading && (
                      <button
                        onClick={stopSpeaking}
                        className="text-[11px] text-red-600 flex items-center gap-1 cursor-pointer"
                      >
                        <VolumeX className="w-3 h-3" /> Stop
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-200 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (isSpeechListening) recognitionRef.current?.stop();
                else if (recognitionRef.current) recognitionRef.current.start();
                else alert('Voice input works in Chrome or Edge.');
              }}
              className={`p-2 rounded-lg border cursor-pointer ${
                isSpeechListening
                  ? 'bg-red-600 text-white border-red-600'
                  : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
              }`}
              title="Voice input"
            >
              {isSpeechListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isSpeechListening ? 'Listening...' : 'Type a question...'}
              className="flex-1 px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900"
              disabled={isSpeechListening}
            />
            <button
              type="submit"
              className="p-2 bg-gray-900 hover:bg-gray-800 text-white rounded-lg cursor-pointer"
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
