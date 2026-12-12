import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  X,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  ShieldAlert,
  Bot,
} from 'lucide-react';
import { LanguageCode } from '../../types';
import { translations } from '../../translations';
import { api, ChatHistoryItem } from '../../services/api';

interface RajendraAiAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  language: LanguageCode;
  onNavigateToTab: (tab: string) => void;
}

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export const RajendraAiAssistant: React.FC<RajendraAiAssistantProps> = ({
  isOpen,
  onClose,
  language,
  onNavigateToTab,
}) => {
  const t = translations[language];
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-init',
      sender: 'assistant',
      text: t.aiAssistant.welcomeMsg,
      timestamp: 'Just now',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const quickPrompts = [
    {
      label: 'Free Home Delivery (₹0)',
      query: 'How does free home delivery work across Saheed Nagar and Bhubaneswar?',
    },
    {
      label: '20% Discount Offer',
      query: 'Which medicines and surgical products qualify for up to 20% off?',
    },
    {
      label: 'Dosage & Product Guidance',
      query: 'Can a pharmacist consultant guide me on dosage timing and BP monitor use?',
    },
    {
      label: 'Store Address & Timings',
      query: 'What is the address and opening hours of Rajendra Pharma Care?',
    },
  ];

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isLoading) return;

    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const historyForApi: ChatHistoryItem[] = messages.slice(-4).map((m) => ({
        sender: m.sender,
        text: m.text,
      }));

      const replyText = await api.askAiAssistant(text, language, historyForApi);

      const assistantMsg: Message = {
        id: `msg-ai-${Date.now()}`,
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);

      if (voiceEnabled && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(replyText.slice(0, 220));
          utterance.lang = language === 'hi' ? 'hi-IN' : language === 'or' ? 'or-IN' : 'en-IN';
          utterance.rate = 1.0;
          window.speechSynthesis.speak(utterance);
        } catch {
          // Ignore synthesis errors
        }
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-err-${Date.now()}`,
          sender: 'assistant',
          text: 'Our Care Consultant is ready to help with free home delivery orders and product questions. Call 8455087117 or visit our Products tab.',
          timestamp: 'Just now',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleVoiceInput = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = language === 'hi' ? 'hi-IN' : language === 'or' ? 'or-IN' : 'en-IN';
      recognition.onstart = () => setIsListening(true);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        setIsListening(false);
        handleSend(transcript);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={onClose}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 bg-slate-900 hover:bg-emerald-700 text-white px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-full shadow-xl border border-amber-100/20 flex items-center gap-2 transition-colors cursor-pointer"
        aria-label="Open Rajendra Care Consultant"
      >
        <Sparkles className="w-5 h-5 text-emerald-300" />
        <span className="font-semibold text-xs sm:text-sm hidden sm:inline pr-1">Care Consultant</span>
      </button>
    );
  }

  return (
    <div className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:bottom-5 sm:right-5 z-50 w-auto sm:w-[420px] h-[min(600px,85dvh)] bg-white text-slate-900 rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-slate-900 text-white p-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-700 flex items-center justify-center text-white">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display font-bold text-sm">{t.aiAssistant.title}</h3>
            <p className="text-[11px] text-slate-300 line-clamp-1">{t.aiAssistant.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setVoiceEnabled(!voiceEnabled)}
            className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-white/10 cursor-pointer"
            title={voiceEnabled ? 'Mute voice readout' : 'Enable voice readout'}
          >
            {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-white/10 cursor-pointer"
            aria-label="Close consultant drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Disclaimer Strip */}
      <div className="bg-amber-50 px-3 py-1.5 text-[10px] text-amber-950 border-b border-amber-100 flex items-center gap-1.5 shrink-0">
        <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0" />
        <span className="line-clamp-1">{t.aiAssistant.disclaimer}</span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'assistant' && (
              <div className="w-7 h-7 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`max-w-[82%] rounded-2xl p-3 text-xs leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-800 border border-slate-200'
              }`}
            >
              <p className="whitespace-pre-wrap">{msg.text}</p>
              <div
                className={`text-[9px] mt-1 text-right ${
                  msg.sender === 'user' ? 'text-slate-400' : 'text-slate-400'
                }`}
              >
                {msg.timestamp}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-xs text-slate-500 bg-white p-3 rounded-2xl w-fit border border-slate-200">
            <span>Checking store stock & free delivery desk...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto shrink-0">
        {quickPrompts.map((chip, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSend(chip.query)}
            className="text-[11px] bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-700 px-3 py-1 rounded-lg whitespace-nowrap transition-colors border border-slate-200 shrink-0 cursor-pointer"
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="p-3 bg-white border-t border-slate-200 shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={toggleVoiceInput}
            className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
              isListening
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border-slate-200'
            }`}
            title="Voice query"
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={isListening ? t.aiAssistant.voiceActive : t.aiAssistant.inputPlaceholder}
            className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-600"
          />

          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white p-2.5 rounded-xl cursor-pointer transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 pt-2 px-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <button
              type="button"
              onClick={() => {
                onNavigateToTab('medicines');
                onClose();
              }}
              className="hover:text-emerald-700 font-medium cursor-pointer"
            >
              Products
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigateToTab('enquiry');
                onClose();
              }}
              className="hover:text-emerald-700 font-medium cursor-pointer"
            >
              Enquiry
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigateToTab('consultant');
                onClose();
              }}
              className="hover:text-emerald-700 font-medium cursor-pointer"
            >
              Consultant
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigateToTab('locator');
                onClose();
              }}
              className="hover:text-emerald-700 font-medium cursor-pointer"
            >
              Free Delivery
            </button>
          </div>
          <span className="text-slate-400">Saheed Nagar · 8455087117</span>
        </div>
      </div>
    </div>
  );
};
