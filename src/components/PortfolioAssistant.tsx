"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Bot, Send, Sparkles, X } from "lucide-react";

interface ActionLink {
  label: string;
  href: string;
  external?: boolean;
}

interface MessageItem {
  id: string;
  role: "user" | "assistant";
  content: string;
  links?: ActionLink[];
}

const STARTER_PROMPTS = [
  "Show live projects",
  "How much is a website or POS?",
  "M-Pesa & WhatsApp AI stack",
  "How do I hire Gift?",
];

const INITIAL_MESSAGE: MessageItem = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi — I'm Gift's Studio Assistant. Ask about his 6 live systems, development rates in KES/USD, or his Next.js + M-Pesa stack.",
  links: [
    { label: "Explore /work", href: "/work" },
    { label: "Rate Calculator", href: "/services#calculator" },
  ],
};

export const PortfolioAssistant: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<MessageItem[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(1);

  const nextId = (prefix: string) => {
    nextIdRef.current += 1;
    return `${prefix}-${nextIdRef.current}`;
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: MessageItem = {
      id: nextId("u"),
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: nextId("e"),
            role: "assistant",
            content:
              data?.error ||
              "Something went wrong. You can explore /work or message Gift directly on WhatsApp.",
            links: [{ label: "Open /work", href: "/work" }],
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: nextId("a"),
            role: "assistant",
            content: data.reply,
            links: Array.isArray(data.links) ? data.links : undefined,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("e"),
          role: "assistant",
          content:
            "Network error reaching the assistant. Please try again or visit /work.",
          links: [{ label: "Open /work", href: "/work" }],
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Launcher Button stacked cleanly above WhatsApp button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close AI Studio Assistant" : "Open AI Studio Assistant"}
        className="fixed bottom-[74px] right-[22px] z-[60] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FAF8F4] text-[#141416] border border-[#141416]/20 shadow-[0_10px_26px_rgba(0,0,0,0.22)] hover:border-[#D96B18] hover:-translate-y-0.5 transition-all text-xs font-semibold cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-[#D96B18]" />
        <span className="hidden sm:inline">{open ? "Close AI" : "Ask AI"}</span>
      </button>

      {/* Assistant Drawer */}
      {open && (
        <aside
          role="dialog"
          aria-label="Gift Mukhwana Studio AI Assistant"
          className="fixed bottom-[126px] right-[14px] sm:right-[22px] z-[70] w-[calc(100vw-28px)] sm:w-[390px] max-h-[70vh] flex flex-col rounded-2xl bg-[#FAF8F4] text-[#141416] border border-[#141416]/15 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-[#141416] text-[#FAF8F4] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#D96B18]/20 border border-[#F28621]/50 flex items-center justify-center">
                <Bot className="w-4 h-4 text-[#F28621]" />
              </span>
              <div>
                <div className="text-xs font-bold tracking-wide">
                  Studio Concierge AI
                </div>
                <div className="text-[10px] text-white/60 font-mono uppercase tracking-wider">
                  Projects · Rates · Stack
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Messages */}
          <div
            ref={scrollRef}
            data-lenis-prevent
            className="flex-1 min-h-[220px] max-h-[360px] overflow-y-auto p-4 space-y-3 bg-[#F6F3EC]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#141416] text-[#FAF8F4] rounded-br-sm"
                      : "bg-white text-[#141416] border border-[#141416]/10 rounded-bl-sm shadow-xs"
                  }`}
                >
                  {msg.content}
                </div>

                {msg.links && msg.links.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {msg.links.map((link) =>
                      link.external ? (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D96B18]/10 text-[#D96B18] hover:bg-[#D96B18] hover:text-white text-[11px] font-semibold transition-colors"
                        >
                          {link.label}
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      ) : (
                        <Link
                          key={link.label}
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#141416]/8 text-[#141416] hover:bg-[#141416] hover:text-[#FAF8F4] text-[11px] font-semibold transition-colors"
                        >
                          {link.label}
                          <ArrowUpRight className="w-3 h-3" />
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-start">
                <div className="px-3.5 py-2 rounded-2xl rounded-bl-sm bg-white border border-[#141416]/10 text-xs text-[#141416]/60 font-mono">
                  Thinking...
                </div>
              </div>
            )}
          </div>

          {/* Starter Chips */}
          {messages.length <= 2 && (
            <div className="px-3 py-2 border-t border-[#141416]/10 bg-[#FAF8F4] flex flex-wrap gap-1.5">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="px-2.5 py-1 rounded-full border border-[#141416]/15 text-[11px] text-[#141416]/80 hover:border-[#D96B18] hover:text-[#D96B18] transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-2.5 border-t border-[#141416]/12 bg-white flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, rates, or stack..."
              maxLength={400}
              className="flex-1 bg-transparent px-2.5 py-1.5 text-xs sm:text-sm text-[#141416] placeholder:text-[#141416]/40 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
              className="p-2 rounded-full bg-[#141416] text-[#FAF8F4] hover:bg-[#D96B18] disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
};
