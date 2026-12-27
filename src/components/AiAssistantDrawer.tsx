import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, Project, QUICK_PROMPTS } from '../data/portfolioData';
import { AssistantMessage, generateAssistantReply } from '../utils/aiAssistant';

interface AiAssistantDrawerProps {
  open: boolean;
  initialPrompt: string | null;
  onConsumeInitialPrompt: () => void;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  onOpenCompliance: () => void;
}

const WELCOME_MSG: AssistantMessage = {
  id: 'welcome',
  role: 'assistant',
  content: `Hi — I am Krishna's grounded portfolio assistant.\n\nAsk me anything about the 5 flagship systems, AWS EKS scaling & chaos recovery proof, the 12 coded SOC 2 controls, SmartExtract OCR, or Solidity/SIWE — or run a live contact-leak audit for Tech Engi / Nashedi AI compliance.`,
  followUps: QUICK_PROMPTS.slice(0, 4),
};

export function AiAssistantDrawer({
  open,
  initialPrompt,
  onConsumeInitialPrompt,
  onClose,
  onSelectProject,
  onOpenCompliance,
}: AiAssistantDrawerProps) {
  const [messages, setMessages] = useState<AssistantMessage[]>([WELCOME_MSG]);
  const [input, setInput] = useState('');
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [streamText, setStreamText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streamText]);

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 180);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', onKey);
      return () => {
        window.clearTimeout(t);
        window.removeEventListener('keydown', onKey);
      };
    }
  }, [open, onClose]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const submitQuery = (raw: string) => {
    const query = raw.trim();
    if (!query || streamingId) return;

    const userMsg: AssistantMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: query,
    };

    const replyData = generateAssistantReply(query);
    const botId = `a-${Date.now() + 1}`;
    const botMsg: AssistantMessage = {
      id: botId,
      role: 'assistant',
      ...replyData,
    };

    setInput('');
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setStreamingId(botId);
    setStreamText('');

    // Smooth ChatGPT-style token streaming reveal
    const full = replyData.content;
    let cursor = 0;
    const step = Math.max(4, Math.ceil(full.length / 42));
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      cursor += step;
      if (cursor >= full.length) {
        setStreamText(full);
        setStreamingId(null);
        if (timerRef.current) window.clearInterval(timerRef.current);
        timerRef.current = null;
      } else {
        setStreamText(full.slice(0, cursor));
      }
    }, 18);
  };

  useEffect(() => {
    if (open && initialPrompt) {
      submitQuery(initialPrompt);
      onConsumeInitialPrompt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialPrompt]);

  const handleReset = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setStreamingId(null);
    setStreamText('');
    setMessages([WELCOME_MSG]);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/30 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            aria-label="Portfolio AI Assistant"
            className="fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[460px] flex flex-col bg-white/95 dark:bg-[#111114]/95 backdrop-blur-2xl border-l border-black/[0.08] dark:border-white/[0.08] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-black/[0.06] dark:border-white/[0.08] shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-apple-ink dark:bg-white text-white dark:text-apple-ink flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold tracking-tight leading-none">
                    Portfolio Assistant
                  </h2>
                  <p className="text-[11px] text-apple-muted dark:text-apple-darkMuted mt-1">
                    Grounded in {PROFILE.name}&apos;s verified repos
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={handleReset}
                  title="New conversation"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-apple-muted hover:text-apple-ink dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={onClose}
                  aria-label="Close AI Assistant"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-apple-muted hover:text-apple-ink dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
              {messages.map((msg) => {
                const isStreaming = streamingId === msg.id;
                const displayText = isStreaming ? streamText : msg.content;
                const linkedProjects = (msg.projectIds || [])
                  .map((id) => PROJECTS.find((p) => p.id === id))
                  .filter((p): p is Project => Boolean(p));

                if (msg.role === 'user') {
                  return (
                    <div key={msg.id} className="flex justify-end">
                      <div className="max-w-[85%] px-4 py-2.5 rounded-3xl rounded-br-lg bg-apple-ink text-white dark:bg-white dark:text-apple-ink text-[13.5px] leading-relaxed shadow-sm">
                        {msg.content}
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className="space-y-3">
                    <div className="flex items-start gap-2.5">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Sparkles className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex-1 min-w-0 space-y-3">
                        <p className="text-[13.5px] leading-relaxed whitespace-pre-line text-apple-ink/90 dark:text-white/90">
                          {displayText}
                          {isStreaming && (
                            <span className="inline-block w-1.5 h-3.5 ml-0.5 align-middle bg-emerald-500 rounded-[1px] animate-cursor-blink" />
                          )}
                        </p>

                        {!isStreaming && msg.highlights && msg.highlights.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {msg.highlights.map((h) => (
                              <span
                                key={h}
                                className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20"
                              >
                                {h}
                              </span>
                            ))}
                          </div>
                        )}

                        {!isStreaming && msg.openCompliance && (
                          <button
                            onClick={onOpenCompliance}
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-medium bg-emerald-500/12 hover:bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 border border-emerald-500/25 transition-colors"
                          >
                            <ShieldCheck className="w-4 h-4" />
                            Open Live Compliance Audit
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        )}

                        {!isStreaming && linkedProjects.length > 0 && (
                          <div className="space-y-2 pt-0.5">
                            {linkedProjects.map((proj) => (
                              <button
                                key={proj.id}
                                onClick={() => {
                                  onClose();
                                  onSelectProject(proj);
                                }}
                                className="w-full flex items-center justify-between gap-3 p-3 rounded-2xl bg-apple-bg dark:bg-white/[0.05] hairline hover:border-apple-blue/40 transition-colors text-left group"
                              >
                                <div className="min-w-0">
                                  <p className="text-xs font-semibold truncate group-hover:text-apple-blue transition-colors">
                                    {proj.shortTitle}
                                  </p>
                                  <p className="text-[11px] text-apple-muted dark:text-apple-darkMuted truncate mt-0.5">
                                    {proj.headlineMetric} {proj.headlineMetricLabel}
                                  </p>
                                </div>
                                <ArrowUpRight className="w-4 h-4 text-apple-muted group-hover:text-apple-blue shrink-0" />
                              </button>
                            ))}
                          </div>
                        )}

                        {!isStreaming && msg.followUps && msg.followUps.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {msg.followUps.map((chip) => (
                              <button
                                key={chip}
                                onClick={() => submitQuery(chip)}
                                className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/[0.04] dark:bg-white/[0.06] hover:bg-black/[0.08] dark:hover:bg-white/[0.12] text-apple-ink/80 dark:text-white/80 transition-colors"
                              >
                                {chip}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitQuery(input);
              }}
              className="p-4 border-t border-black/[0.06] dark:border-white/[0.08] shrink-0"
            >
              <div className="flex items-center gap-2 pl-4 pr-2 py-2 rounded-full bg-apple-bg dark:bg-white/[0.06] hairline focus-within:ring-2 focus-within:ring-apple-blue/35 transition-shadow">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about EKS, SOC 2, OCR, Web3, or leaks..."
                  className="flex-1 bg-transparent text-[13.5px] focus:outline-none placeholder:text-apple-muted dark:placeholder:text-apple-darkMuted"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || Boolean(streamingId)}
                  aria-label="Send message"
                  className="w-8 h-8 rounded-full flex items-center justify-center bg-apple-ink text-white dark:bg-white dark:text-apple-ink disabled:opacity-30 hover:opacity-90 transition-opacity shrink-0"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[10.5px] text-center text-apple-muted dark:text-apple-darkMuted mt-2">
                Answers run locally from verified portfolio facts · Zero external contact data
              </p>
            </form>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
