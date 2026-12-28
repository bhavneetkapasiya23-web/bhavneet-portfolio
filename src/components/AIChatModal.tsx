import React, { useState, useRef, useEffect } from 'react';
import { Send, RefreshCcw, X } from 'lucide-react';
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
} from '@/components/liquid-glass/glass-dialog';
import { personalInfo } from '@/data/portfolioData';

interface AIChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    sender: 'assistant',
    text: `Hello! Ask me about Bhavneet's projects (InvoiceFlow, AI Website Builder, Stock Dashboard, GleanInsights), his Kaalstrike internship, technical stack, or education.`,
    timestamp: 'Now',
  },
];

const PRESET_QUESTIONS = [
  'Primary tech stack?',
  'InvoiceFlow details',
  'Kaalstrike internship',
  'Education & MIET',
  'Contact details',
];

export const AIChatModal: React.FC<AIChatModalProps> = ({ isOpen, onClose, onOpenResume }) => {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const generateAnswer = (query: string): string => {
    const q = query.toLowerCase();

    if (
      q.includes('skill') ||
      q.includes('stack') ||
      q.includes('technolog') ||
      q.includes('language')
    ) {
      return `Bhavneet's core toolkit:\n• Languages: JavaScript (ES6+), TypeScript, Python, Java, SQL\n• Frontend: React.js, Tailwind CSS, HTML5/CSS3, Recharts, Motion\n• Backend: Node.js, Express.js, REST APIs, JWT Auth, WebSockets\n• Data: PostgreSQL, Neon PostgreSQL, Prisma ORM\n• AI: Prompt Engineering, OpenRouter API, Gemini API\n• Tooling: Git, GitHub, Vercel, Postman, Stripe API, VS Code`;
    }

    if (q.includes('ai website builder') || q.includes('website builder') || q.includes('prompt')) {
      return `AI Website Builder (2025) — full-stack prompt-to-site generator.\n• Live: https://ai-site-builder-2tq6.vercel.app/\n• Source: https://github.com/bhavneetkapasiya23-web/ai-site-builder\n• Built with React, Node/Express, PostgreSQL + Prisma (Neon), OpenRouter API, Stripe credit system, and JWT auth.`;
    }

    if (q.includes('stock') || q.includes('websocket') || q.includes('dashboard')) {
      return `Real-Time Stock Dashboard (2025).\n• Live: https://live-stock-dashboard-tau.vercel.app/\n• Source: https://github.com/bhavneetkapasiya23-web/live-stock-dashboard\n• Built with React, TypeScript, Recharts, and WebSockets for smooth streaming price updates.`;
    }

    if (
      q.includes('observability') ||
      q.includes('glean') ||
      q.includes('telemetry') ||
      q.includes('metric')
    ) {
      return `GleanInsights — AI-Powered Observability Platform (2026).\n• Live: https://gleaninsights.vercel.app\n• Source: https://github.com/bhavneetkapasiya23-web/Glean-Insights\n• Built with React, TypeScript, Tailwind CSS, and REST APIs for microservice latency monitoring, anomaly detection, and root-cause analysis.`;
    }

    if (
      q.includes('invoice') ||
      q.includes('gst') ||
      q.includes('billing') ||
      q.includes('invoiceflow') ||
      q.includes('cron') ||
      q.includes('pdfkit')
    ) {
      return `InvoiceFlow (2026) — GST-ready SaaS invoicing & billing system.\n• Live: https://invoiceflow-1.vercel.app/\n• Source: https://github.com/bhavneetkapasiya23-web/Invoice-Flow-\n• India GST calculation in integer paise (CGST+SGST intra-state vs IGST inter-state), sequential numbering (INV-2026-0001), strict status machine, PDFKit PDFs, Stripe Checkout + idempotent webhooks, node-cron automation, and OpenRouter AI drafting.`;
    }

    if (
      q.includes('education') ||
      q.includes('college') ||
      q.includes('degree') ||
      q.includes('miet') ||
      q.includes('school')
    ) {
      return `Bhavneet is pursuing a B.Tech in Computer Science and Engineering (Artificial Intelligence) at Meerut Institute of Engineering and Technology (MIET), Meerut (2023 – Present). He completed Class XII (2022–2023) and Class X (2020–2021) at Vardhman Academy, Meerut.`;
    }

    if (q.includes('certif') || q.includes('course')) {
      return `Certifications: JavaScript Fundamentals and React Hooks Course from GreatStack.`;
    }

    if (
      q.includes('kaalstrike') ||
      q.includes('experience') ||
      q.includes('work history') ||
      (q.includes('intern') && !q.includes('availab') && !q.includes('hire') && !q.includes('open'))
    ) {
      return `Web Developer Intern — Kaalstrike Armament Private Limited (25 June 2026 – 24 September 2026, 3 Months, Remote, Paid).\n• Built responsive interfaces with HTML, CSS, and JavaScript\n• Created reusable UI components and integrated backend APIs\n• Fixed UI bugs and cross-browser issues across screen sizes\n• Both the Offer Letter and Experience Letter are linked in the Experience section.`;
    }

    if (
      q.includes('availab') ||
      q.includes('intern') ||
      q.includes('job') ||
      q.includes('hire') ||
      q.includes('role')
    ) {
      return `Yes — Bhavneet is open to Software Engineer, Full-Stack Developer, and AI-focused roles. Reach him at ${personalInfo.email} or ${personalInfo.phone}.`;
    }

    if (
      q.includes('contact') ||
      q.includes('email') ||
      q.includes('phone') ||
      q.includes('reach') ||
      q.includes('github')
    ) {
      return `Direct contact:\n• Email: ${personalInfo.email}\n• Phone: ${personalInfo.phone}\n• Location: ${personalInfo.location}\n• GitHub: ${personalInfo.github}`;
    }

    if (q.includes('resume') || q.includes('cv')) {
      onOpenResume();
      return `Opening Bhavneet's resume preview now.`;
    }

    return `Ask me about InvoiceFlow, GleanInsights, AI Website Builder, Real-Time Stock Dashboard, the Kaalstrike internship, skills, or education.`;
  };

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: generateAnswer(text),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 380);
  };

  return (
    <GlassDialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <GlassDialogContent
        tint={0.88}
        className="w-[min(36rem,calc(100%-2rem))] max-h-[82vh] rounded-[32px] p-5 sm:p-6 text-[#1F1E1C]"
      >
        <div className="flex flex-col h-[520px] max-h-[calc(82vh-3rem)] gap-4">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 shrink-0 pb-3 border-b border-[#E5E0D8]">
            <div>
              <GlassDialogTitle className="font-serif-display text-[26px] leading-[1.1] font-normal text-[#1F1E1C]">
                Ask about Bhavneet
              </GlassDialogTitle>
              <GlassDialogDescription className="mt-0.5! text-[13px] text-[#6B6760] opacity-100">
                Grounded in his resume, projects, and internship
              </GlassDialogDescription>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setMessages(INITIAL_MESSAGES)}
                aria-label="Reset conversation"
                className="h-9 w-9 inline-flex items-center justify-center rounded-full bg-[#F6F3EE] hover:bg-[#EDE8E0] text-[#6B6760] hover:text-[#1F1E1C] transition-colors cursor-pointer"
              >
                <RefreshCcw className="h-4 w-4" />
              </button>
              <GlassDialogClose
                aria-label="Close assistant"
                className="h-9! w-9! px-0! shrink-0 bg-[#1F1E1C]/[0.06] text-[#1F1E1C]"
              >
                <X className="h-4 w-4" />
              </GlassDialogClose>
            </div>
          </div>

          {/* Messages */}
          <div className="min-h-0 flex-1 overflow-y-auto pr-1 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-[14px] leading-[1.55] ${
                    msg.sender === 'user'
                      ? 'bg-[#4F5D75] text-white rounded-br-sm'
                      : 'bg-[#F6F3EE] border border-[#E5E0D8] text-[#1F1E1C] rounded-bl-sm'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                  <span
                    className={`block text-[10px] font-mono mt-1 text-right ${
                      msg.sender === 'user' ? 'text-white/75' : 'text-[#6B6760]'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm bg-[#F6F3EE] border border-[#E5E0D8] px-4 py-2.5 text-[13px] text-[#6B6760]">
                  Thinking...
                </div>
              </div>
            )}

            <div ref={chatBottomRef} />
          </div>

          {/* Quick prompts */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 shrink-0">
            {PRESET_QUESTIONS.map((q) => (
              <button
                type="button"
                key={q}
                onClick={() => handleSend(q)}
                className="px-3 py-1 rounded-full bg-[#F6F3EE] hover:bg-[#EDE8E0] border border-[#E5E0D8] text-[12px] text-[#1F1E1C] whitespace-nowrap cursor-pointer transition-colors shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask a question..."
              className="flex-1 h-11 px-4 rounded-full bg-[#F6F3EE] border border-[#E5E0D8] text-[14px] text-[#1F1E1C] placeholder:text-[#6B6760]/70 focus:outline-none focus:border-[#4F5D75]"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isTyping}
              aria-label="Send message"
              className="h-11 w-11 inline-flex items-center justify-center rounded-full bg-[#4F5D75] hover:bg-[#435066] disabled:opacity-40 text-white transition-colors cursor-pointer shrink-0"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </GlassDialogContent>
    </GlassDialog>
  );
};
