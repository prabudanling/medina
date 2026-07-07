"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles, Loader2, Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED_QUESTIONS = [
  "Apa itu MEDINA CAPITAL?",
  "Jelaskan visi Indonesia Digital 2030",
  "Apa saja 20 Domain strategis?",
  "Bagaimana cara berinvestasi?",
  "Apa itu INA GOV Super App?",
  "Bagaimana roadmap transformasi 2026-2035?",
];

const WELCOME_MESSAGE: Message = {
  role: "assistant",
  content:
    "**Selamat datang di INA GOV AI Assistant** 👋\n\nSaya adalah asisten cerdas resmi ekosistem **MEDINA CAPITAL** — Masyarakat Ekosistem Digital Nasional.\n\nSaya siap membantu Anda memahami:\n- Visi & misi Indonesia Digital 2030\n- 20 Domain × 165 Dokumen PGA\n- INA GOV Super App & ekosistem digital\n- Peluang investasi & partnership\n- Roadmap transformasi 2026-2035\n\nApa yang ingin Anda ketahui?",
};

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  useEffect(() => {
    if (open && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: Message = { role: "user", content: text.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      const assistantMsg: Message = {
        role: "assistant",
        content: data.response || "Maaf, terjadi kesalahan. Silakan coba lagi.",
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Maaf, terjadi kendala koneksi. Silakan coba beberapa saat lagi.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Floating button — navy with gold icon (AA: gold on navy = 6.88:1) */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: "spring" }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 group flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-gradient-to-br from-navy to-navy-deep shadow-2xl shadow-navy/30 hover:shadow-navy/50 transition-shadow border-2 border-gold/40"
        aria-label="AI Assistant"
      >
        {!open && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
            <span className="relative inline-flex h-4 w-4 rounded-full bg-emerald-500 border-2 border-navy-deep" />
          </span>
        )}
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="h-6 w-6 text-gold" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <MessageSquare className="h-6 w-6 text-gold" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Tooltip when closed */}
      {!open && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.5 }}
          className="fixed bottom-8 right-24 z-40 hidden sm:block pointer-events-none"
        >
          <div className="rounded-full bg-white border border-gold/40 px-3 py-1.5 text-xs font-bold text-navy shadow-lg">
            Tanya INA GOV AI ✨
          </div>
        </motion.div>
      )}

      {/* Chat panel — Navy background (dark element, white/gold text = AA compliant) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-4 left-4 sm:left-auto sm:bottom-24 sm:right-6 z-50 w-auto sm:w-[420px] h-[600px] max-h-[75vh] rounded-3xl bg-navy-accent border-2 border-gold/30 shadow-2xl shadow-black/40 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="relative flex items-center gap-3 p-4 border-b border-gold/20 bg-navy-deep/60">
              <div className="absolute inset-0 bg-grid-gold opacity-20" />
              <div className="relative flex items-center gap-3">
                <div className="relative h-10 w-10 rounded-xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center shadow-lg">
                  <Bot className="h-5.5 w-5.5 text-navy-deep" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 border-2 border-navy-deep" />
                </div>
                <div>
                  <div className="font-display font-bold text-white text-sm flex items-center gap-1.5">
                    INA GOV AI Assistant
                    <Sparkles className="h-3.5 w-3.5 text-gold" />
                  </div>
                  <div className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Online · Powered by Sovereign AI
                  </div>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4"
            >
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex gap-2.5",
                    msg.role === "user" ? "flex-row-reverse" : "flex-row"
                  )}
                >
                  <div
                    className={cn(
                      "flex-shrink-0 h-8 w-8 rounded-lg flex items-center justify-center",
                      msg.role === "user"
                        ? "bg-digital/30 text-gold-light"
                        : "bg-gradient-to-br from-gold to-gold-dark text-navy-deep"
                    )}
                  >
                    {msg.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                  </div>
                  <div
                    className={cn(
                      "max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                      msg.role === "user"
                        ? "bg-digital/25 text-white rounded-tr-sm"
                        : "glass-navy text-white/90 rounded-tl-sm border border-gold/15"
                    )}
                  >
                    <MessageContent content={msg.content} />
                  </div>
                </motion.div>
              ))}

              {loading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-2.5"
                >
                  <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-navy-deep">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="glass-navy rounded-2xl rounded-tl-sm px-4 py-3 border border-gold/15">
                    <div className="flex items-center gap-2 text-white/70 text-xs">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      INA GOV AI sedang berpikir...
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Suggested questions (only show at start) */}
              {messages.length === 1 && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="pt-2"
                >
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-gold/70 mb-2 px-1">
                    Pertanyaan populer
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        onClick={() => sendMessage(q)}
                        className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 text-[11px] text-gold-light hover:bg-gold/20 hover:border-gold/50 transition-colors text-left"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-3 border-t border-gold/20 bg-navy-deep/60">
              <div className="flex items-center gap-2 rounded-full bg-white/8 border border-gold/20 pl-4 pr-1.5 py-1.5 focus-within:border-gold/50 transition-colors">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Tulis pesan untuk INA GOV AI..."
                  disabled={loading}
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  className="flex-shrink-0 h-8 w-8 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-navy-deep disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 transition-transform"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                </button>
              </div>
              <p className="text-center text-[9px] text-white/40 mt-1.5">
                INA GOV AI · Demonstrasi AI Government MEDINA CAPITAL
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MessageContent({ content }: { content: string }) {
  // Simple markdown rendering for bold and line breaks
  const parts = content.split(/(\*\*[^*]+\*\*)/g);
  return (
    <div className="space-y-1">
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-gold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return (
          <span key={i}>
            {part.split("\n").map((line, j, arr) => (
              <span key={j}>
                {line}
                {j < arr.length - 1 && <br />}
              </span>
            ))}
          </span>
        );
      })}
    </div>
  );
}
