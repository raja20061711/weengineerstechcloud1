import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Send,
  Sparkles,
  Bot,
  User,
  ArrowRight,
  Code,
  Shield,
  Layers,
  Phone,
  Mail,
  CheckCircle2,
  Minimize2,
  ExternalLink,
  ChevronRight,
  Compass,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  links?: { label: string; url: string }[];
  timestamp: string;
}

const WEXA_QUICK_ACTIONS = [
  { label: 'Project Consultation', query: 'I want to build a software project' },
  { label: 'Production Portfolio', query: 'Show me your live client projects' },
  { label: 'Executive Leadership', query: 'Who leads the WeEngineersTech team?' },
  { label: 'Direct Engineering Contact', query: 'How can I contact engineering leadership?' },
];

export const ExecutiveChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-init',
      sender: 'bot',
      text: 'Hello, I am WEXA — your WeEngineersTech corporate AI consultant. How may I assist your business or engineering requirements today?',
      links: [
        { label: 'Explore Production Projects', url: '/projects' },
        { label: 'Submit Project Brief', url: '/contact' },
      ],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (textToSend?: string) => {
    const userQuery = (textToSend || input).trim();
    if (!userQuery) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: userQuery,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = generateBotResponse(userQuery);
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 450);
  };

  const generateBotResponse = (query: string): ChatMessage => {
    const q = query.toLowerCase();
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Client Projects query
    if (
      q.includes('project') ||
      q.includes('portfolio') ||
      q.includes('client') ||
      q.includes('greenestep') ||
      q.includes('manohar') ||
      q.includes('agr') ||
      q.includes('journey') ||
      q.includes('work')
    ) {
      return {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: 'WeEngineersTech delivers mission-critical platforms across enterprise sectors. Here are our flagship verified production deliverables:\n\n• GreeneStep Intelligent Systems (Enterprise AI & ERP)\n• Journey Analytics (Customer 360 Behavioral Platform)\n• AGR Gold Application (Live Bullion Feeds & Secure Ledger)\n• Manohar Jewellery (Luxury Gemstone 3D Storefront)\n• Change Coach (Executive Coaching & Automated Workflows)\n• MultipliersKraft (Strategic Partner & OKR Portal)',
        links: [
          { label: 'View Verified Portfolio', url: '/projects' },
          { label: 'Request Architectural Proposal', url: '/contact' },
        ],
        timestamp: time,
      };
    }

    // Services & Tech Stack query
    if (
      q.includes('service') ||
      q.includes('tech') ||
      q.includes('stack') ||
      q.includes('build') ||
      q.includes('web') ||
      q.includes('mobile') ||
      q.includes('ai')
    ) {
      return {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: 'Our engineering core architects bespoke solutions across:\n\n• Enterprise Web & Cloud Architectures (React, Next.js, Node.js, TS)\n• Cross-Platform Mobile Applications (iOS & Android)\n• High-Frequency FinTech & Bullion Trading Systems\n• Applied AI Agents, RAG Pipelines & Data Analytics\n• Design Systems & Micro-Interactions (Figma to Code)',
        links: [
          { label: 'Explore Engineering Services', url: '/services' },
          { label: 'Engineering Process', url: '/process' },
        ],
        timestamp: time,
      };
    }

    // Team query
    if (
      q.includes('team') ||
      q.includes('lead') ||
      q.includes('who') ||
      q.includes('ceo') ||
      q.includes('members') ||
      q.includes('architect')
    ) {
      return {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: 'WeEngineersTech is governed by a dedicated board of 15 executive officers and domain architects, led by:\n\n• Balanavin S (D.C.E) — Chief Executive Officer (CEO)\n• Suresh R — Co-Founder & Placement Training Manager\n• Maharaja T — Chief Technology Officer (CTO)\n• Mathivanan M — Chief Financial Officer (CFO)\n• Saranya S — Chief Operating Officer (COO)\n...supported by our specialized web, mobile, QA, and UI/UX squad leads.',
        links: [{ label: 'Meet All 15 Leaders', url: '/team' }],
        timestamp: time,
      };
    }

    // Pricing / INR query
    if (q.includes('price') || q.includes('cost') || q.includes('inr') || q.includes('quote') || q.includes('budget')) {
      return {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: 'We provide structured, milestone-based engineering packages in INR (₹) tailored to project scope, SLA tier, and infrastructure scaling.\n\nSubmit your technical brief to receive a detailed architectural estimate and deliverables breakdown within 24 hours.',
        links: [
          { label: 'View Pricing & Packages', url: '/pricing' },
          { label: 'Submit Technical Brief', url: '/contact' },
        ],
        timestamp: time,
      };
    }

    // Contact query
    if (
      q.includes('contact') ||
      q.includes('email') ||
      q.includes('reach') ||
      q.includes('hire') ||
      q.includes('phone') ||
      q.includes('call')
    ) {
      return {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: 'You can engage directly with our technical leadership:\n\n• Project Brief: Submit specifications on our portal for an architectural roadmap in 24 hours.\n• Corporate Email: contact@weengineers.tech\n• Corporate HQ: Tamil Nadu, India',
        links: [
          { label: 'Submit Project Brief', url: '/contact' },
          { label: 'Email Engineering Team', url: 'mailto:contact@weengineers.tech' },
        ],
        timestamp: time,
      };
    }

    // Default Fallback
    return {
      id: `b-${Date.now()}`,
      sender: 'bot',
      text: 'I can help you review our verified production deliverables, schedule an architectural consultation, or submit an enterprise project inquiry. Select an option below or type your inquiry.',
      links: [
        { label: 'View Real Deliverables', url: '/projects' },
        { label: 'Schedule Consultation', url: '/contact' },
      ],
      timestamp: time,
    };
  };

  return (
    <>
      {/* ── Sleek WEXA AI Floating Trigger Button ── */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle WEXA Corporate AI Assistant"
        className="fixed bottom-6 right-6 z-40 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#121626] via-[#101422] to-[#0A0D18] hover:from-[#171D30] hover:to-[#0E1320] border border-[#D4972C]/40 hover:border-[#E6C875] text-white shadow-[0_0_25px_rgba(212,151,44,0.2)] hover:shadow-[0_0_35px_rgba(212,151,44,0.35)] flex items-center gap-2.5 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-xl group"
      >
        <div className="relative">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#E6C875] via-[#D4972C] to-[#A86F1C] flex items-center justify-center text-[#0A0D14] shadow-md group-hover:rotate-12 transition-transform">
            <Sparkles className="w-3.5 h-3.5 stroke-[2.5]" />
          </div>
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400" />
        </div>
        <div className="text-left font-sans">
          <span className="text-xs font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-[#E6C875] block leading-none">
            WEXA AI
          </span>
          <span className="text-[9.5px] font-mono font-bold text-slate-400 block leading-none mt-0.5">
            Corporate Assistant
          </span>
        </div>
      </button>

      {/* ── WEXA AI Dialog Panel ── */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 sm:right-6 z-50 w-[92vw] sm:w-[410px] h-[580px] max-h-[85vh] rounded-3xl bg-[#090D18]/95 border border-[#D4972C]/30 shadow-[0_20px_60px_rgba(0,0,0,0.9)] backdrop-blur-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200 text-slate-100 font-sans">
          {/* Header */}
          <div className="px-5 py-4 border-b border-white/[0.08] bg-gradient-to-r from-[#121626] to-[#0A0D16] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#E6C875] via-[#D4972C] to-[#A86F1C] text-[#0A0D14] flex items-center justify-center shadow-lg">
                <Sparkles className="w-4 h-4 stroke-[2.5]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-black text-white tracking-wide">WEXA</h3>
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-[#D4972C]/15 text-[#E6C875] border border-[#D4972C]/30">
                    AI 2.0
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>WeEngineersTech Corporate Assistant</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close WEXA Assistant"
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Flow */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 no-scrollbar text-xs leading-relaxed">
            {messages.map((m) => {
              const isBot = m.sender === 'bot';
              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${isBot ? 'items-start' : 'items-end'}`}
                >
                  <div
                    className={`max-w-[88%] p-3.5 rounded-2xl whitespace-pre-line shadow-md ${
                      isBot
                        ? 'bg-[#121626]/90 border border-white/10 text-slate-200 rounded-tl-sm'
                        : 'bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] text-[#0A0D14] font-semibold rounded-tr-sm'
                    }`}
                  >
                    {m.text}

                    {/* Action Links */}
                    {m.links && m.links.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap gap-1.5">
                        {m.links.map((lnk) => (
                          <Link
                            key={lnk.label}
                            to={lnk.url}
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10.5px] font-bold bg-white/10 hover:bg-white/20 text-[#E6C875] border border-white/10 transition-colors"
                          >
                            <span>{lnk.label}</span>
                            <ChevronRight className="w-3 h-3" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                  <span className="text-[9px] font-mono text-slate-500 mt-1 px-1">
                    {m.timestamp}
                  </span>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-1.5 p-3 rounded-2xl bg-[#121626] border border-white/10 w-20">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]" />
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Action Chips */}
          <div className="px-3 py-2 border-t border-white/[0.06] bg-black/40 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {WEXA_QUICK_ACTIONS.map((action) => (
              <button
                key={action.label}
                onClick={() => handleSend(action.query)}
                className="px-2.5 py-1 rounded-xl text-[10.5px] font-medium bg-white/[0.04] hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 hover:border-[#D4972C]/40 transition-all cursor-pointer whitespace-nowrap flex-shrink-0"
              >
                {action.label}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 border-t border-white/[0.08] bg-[#0A0D16] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask WEXA about projects, services, tech stack..."
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#D4972C]"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message to WEXA"
              className="w-9 h-9 rounded-xl bg-gradient-to-r from-[#A86F1C] to-[#DFBA62] hover:brightness-110 disabled:opacity-30 disabled:cursor-not-allowed text-[#0A0D14] flex items-center justify-center transition-all cursor-pointer flex-shrink-0 shadow-md"
            >
              <Send className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default ExecutiveChatbot;
