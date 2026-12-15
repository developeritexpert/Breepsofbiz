import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Bot, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { requestAssistantReply } from "@/lib/ai-provider";
import { type ChatContextState } from "@/lib/chatbot-engine";
import { QUICK_SUGGESTIONS, WELCOME_MESSAGE } from "@/lib/chatbot-knowledge";

export interface UiChatMessage {
  role: "user" | "assistant";
  content: string;
}

const SESSION_STORAGE_KEY = "breep-local-chat-v1";
const INITIAL_MESSAGE: UiChatMessage = { role: "assistant", content: WELCOME_MESSAGE };

interface StoredSession {
  messages: UiChatMessage[];
  context: ChatContextState;
}

function loadSession(): StoredSession {
  if (typeof window === "undefined") {
    return { messages: [INITIAL_MESSAGE], context: {} };
  }
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return { messages: [INITIAL_MESSAGE], context: {} };
    const parsed = JSON.parse(raw) as Partial<StoredSession>;
    const validMessages = Array.isArray(parsed.messages)
      ? parsed.messages.filter(
        (m): m is UiChatMessage =>
          Boolean(m) &&
          typeof m === "object" &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim().length > 0,
      )
      : [];
    return {
      messages: validMessages.length > 0 ? validMessages : [INITIAL_MESSAGE],
      context: parsed.context && typeof parsed.context === "object" ? parsed.context : {},
    };
  } catch {
    return { messages: [INITIAL_MESSAGE], context: {} };
  }
}

const TOKEN_REGEX =
  /(info@breepsofbiz\.com|\+91\s?\d{5}\s?\d{5}|\/(?:services(?:#[a-z0-9-]+)?|courses(?:\/[a-z0-9-]+)?|projects|about|contact)\b)/gi;

function renderChatContent(content: string): ReactNode {
  const parts = content.split(TOKEN_REGEX);
  const linkCls = "font-medium text-primary underline underline-offset-2 hover:text-accent";

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.toLowerCase() === "info@breepsofbiz.com") {
      return (
        <a key={idx} href={`mailto:${part}`} className={linkCls}>
          {part}
        </a>
      );
    }

    if (/^\+91\s?\d{5}\s?\d{5}$/.test(part)) {
      return (
        <a key={idx} href={`tel:${part.replace(/\s+/g, "")}`} className={linkCls}>
          {part}
        </a>
      );
    }

    if (part.startsWith("/services#")) {
      const hash = part.slice("/services#".length);
      return (
        <Link key={idx} to="/services" hash={hash} className={linkCls}>
          {part}
        </Link>
      );
    }

    if (part.startsWith("/courses/")) {
      const slug = part.slice("/courses/".length);
      return (
        <Link key={idx} to="/courses/$slug" params={{ slug }} className={linkCls}>
          {part}
        </Link>
      );
    }

    if (
      part === "/services" ||
      part === "/courses" ||
      part === "/projects" ||
      part === "/about" ||
      part === "/contact"
    ) {
      return (
        <Link key={idx} to={part} className={linkCls}>
          {part}
        </Link>
      );
    }

    return part;
  });
}

export function ChatWidget() {
  const initial = useRef<StoredSession | null>(null);
  if (!initial.current) {
    initial.current = loadSession();
  }

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<UiChatMessage[]>(initial.current.messages);
  const [context, setContext] = useState<ChatContextState>(initial.current.context);
  const [suggestions, setSuggestions] = useState<string[]>([...QUICK_SUGGESTIONS]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const endRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const timerRef = useRef<number | null>(null);
  const mountedRef = useRef(true);

  const hasUserMessages = messages.some((m) => m.role === "user");

  // Preserve conversation history & context during the active session.
  useEffect(() => {
    try {
      window.sessionStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify({ messages, context }),
      );
    } catch {
      // Ignore storage errors in restricted environments.
    }
  }, [messages, context]);

  // Auto-scroll to the latest message.
  useEffect(() => {
    if (!open) return;
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  // Focus input when opened.
  useEffect(() => {
    if (open) {
      textareaRef.current?.focus();
    }
  }, [open]);

  // Clean up pending typing timer on unmount.
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function submitMessage(rawText: string) {
    const text = rawText.trim();
    if (!text || typing) return;

    const nextHistory = [...messages, { role: "user" as const, content: text }];
    setMessages(nextHistory);
    setInput("");
    setError(null);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    setTyping(true);

    try {
      const result = await requestAssistantReply({
        message: text,
        history: nextHistory,
        context,
      });

      if (!mountedRef.current) return;

      const delay = result.source === "ai-api" ? 80 : 280;
      timerRef.current = window.setTimeout(() => {
        if (!mountedRef.current) return;
        setMessages((prev) => [...prev, { role: "assistant", content: result.reply }]);
        setContext(result.context);
        setSuggestions(
          result.suggestions && result.suggestions.length > 0
            ? result.suggestions
            : [...QUICK_SUGGESTIONS],
        );
        setTyping(false);
        timerRef.current = null;
      }, delay);
    } catch {
      if (!mountedRef.current) return;
      setError("Unable to reach the assistant right now. Please try again.");
      setTyping(false);
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submitMessage(input);
    }
  }

  function handleClear() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setTyping(false);
    setError(null);
    setMessages([INITIAL_MESSAGE]);
    setContext({});
    setSuggestions([...QUICK_SUGGESTIONS]);
    setInput("");
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Breep AI Assistant"
          className="mobile-r10 flex w-[calc(100vw-2.5rem)] max-w-[360px] flex-col overflow-hidden rounded-[1.5rem] border border-border bg-white shadow-soft"
        >
          {/* Header */}
          <div className="relative flex items-center justify-between bg-navy px-5 py-4 text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                background:
                  "radial-gradient(60% 100% at 15% 0%, color-mix(in oklab, var(--color-primary-blue) 45%, transparent), transparent 70%), radial-gradient(50% 90% at 95% 100%, color-mix(in oklab, var(--color-accent-orange) 35%, transparent), transparent 70%)",
              }}
            />
            <div className="relative z-10 flex items-center gap-3">
              <span className="bg-brand-gradient grid size-10 place-items-center rounded-full text-white shadow-glow">
                <Bot className="size-5" />
              </span>
              <div>
                <span className="block text-sm font-bold leading-tight text-white">Breep AI</span>
                <span className="mt-0.5 flex items-center gap-1.5 text-xs text-white/75">
                  <span className="size-2 rounded-full bg-[var(--color-accent-orange)]" />
                  Online now
                </span>
              </div>
            </div>
            <div className="relative z-10 flex items-center gap-1.5">
              {hasUserMessages && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Clear conversation"
                  title="Clear conversation"
                  className="grid size-8 place-items-center rounded-[100px] bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <RotateCcw className="size-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat assistant"
                className="grid size-8 place-items-center rounded-[100px] bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          {/* Conversation */}
          <div className="max-h-[360px] space-y-3 overflow-y-auto bg-[#F7F9FB] p-4">
            {messages.map((m, i) =>
              m.role === "assistant" ? (
                <div
                  key={i}
                  className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tl-sm border border-border bg-white px-4 py-3 text-sm leading-relaxed text-foreground shadow-xs"
                >
                  {renderChatContent(m.content)}
                </div>
              ) : (
                <div
                  key={i}
                  className="ml-auto max-w-[80%] whitespace-pre-wrap rounded-2xl rounded-tr-sm bg-primary px-4 py-3 text-sm leading-relaxed text-white shadow-xs"
                >
                  {m.content}
                </div>
              ),
            )}

            {typing && (
              <div
                aria-label="Breep AI is typing"
                className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-border bg-white px-4 py-3 text-sm text-muted-foreground shadow-xs"
              >
                <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.2s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.1s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-primary" />
              </div>
            )}

            {!typing && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {suggestions.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => submitMessage(chip)}
                    className="inline-flex items-center gap-1 rounded-[100px] border border-border bg-white px-3 py-1 text-xs font-medium text-foreground/80 transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <Sparkles className="size-3 text-accent" />
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
              >
                {error}
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitMessage(input);
            }}
            className="flex items-end gap-2 border-t border-border bg-white p-3"
          >
            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                e.currentTarget.style.height = "auto";
                e.currentTarget.style.height = `${Math.min(e.currentTarget.scrollHeight, 96)}px`;
              }}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything..."
              aria-label="Chat message"
              disabled={typing}
              className="mobile-r10 max-h-24 flex-1 resize-none rounded-[1.25rem] border border-border bg-[#F7F9FB] px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={typing || !input.trim()}
              aria-label="Send message"
              className="grid size-9 shrink-0 place-items-center rounded-[100px] bg-[var(--color-accent-yellow)] text-white transition-colors hover:bg-[var(--dark)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="size-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating circular animated orbital AI launcher */}
      <style>{`
        @keyframes aiOrbitSpinA {
          from { transform: rotate(-28deg); }
          to { transform: rotate(332deg); }
        }
        @keyframes aiOrbitSpinB {
          from { transform: rotate(34deg); }
          to { transform: rotate(-326deg); }
        }
        @keyframes aiOrbitSpinC {
          from { transform: rotate(90deg); }
          to { transform: rotate(450deg); }
        }
        @keyframes aiCoreBreathe {
          0%, 100% { transform: scale(0.92); opacity: 0.85; }
          50% { transform: scale(1.12); opacity: 1; }
        }
        @keyframes aiRingSweep {
          to { stroke-dashoffset: -64; }
        }
        .ai-orbit-a {
          transform-box: view-box;
          transform-origin: 16px 16px;
          animation: aiOrbitSpinA 14s linear infinite;
        }
        .ai-orbit-b {
          transform-box: view-box;
          transform-origin: 16px 16px;
          animation: aiOrbitSpinB 19s linear infinite;
        }
        .ai-orbit-c {
          transform-box: view-box;
          transform-origin: 16px 16px;
          animation: aiOrbitSpinC 24s linear infinite;
        }
        .ai-core-breathe {
          transform-box: view-box;
          transform-origin: 16px 16px;
          animation: aiCoreBreathe 3.2s ease-in-out infinite;
        }
        .ai-ring-sweep {
          animation: aiRingSweep 4.5s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .ai-orbit-a,
          .ai-orbit-b,
          .ai-orbit-c,
          .ai-core-breathe,
          .ai-ring-sweep {
            animation: none;
          }
          .ai-orbit-particle {
            display: none;
          }
        }
      `}</style>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close Chat with AI" : "Chat with AI"}
        className="group relative grid size-[54px] place-items-center rounded-full border border-[#5BC9DF]/35 bg-[#111820] text-white shadow-[0_12px_30px_-8px_rgba(2,8,20,0.65),0_0_18px_-4px_rgba(91,201,223,0.28)] transition-all duration-200 hover:border-[#5BC9DF]/75 hover:brightness-110 hover:shadow-[0_14px_34px_-8px_rgba(2,8,20,0.75),0_0_24px_-2px_rgba(91,201,223,0.48)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5BC9DF] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
      >
        {/* Subtle holographic inner aura */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-1 rounded-full bg-[radial-gradient(circle_at_center,rgba(91,201,223,0.2)_0%,rgba(56,158,194,0.06)_55%,transparent_75%)]"
        />

        {/* Accessible hover / focus tooltip */}
        <span
          role="tooltip"
          className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg border border-[#5BC9DF]/25 bg-[#111820] px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
        >
          {open ? "Close AI Assistant" : "Chat with AI"}
        </span>

        {open ? (
          <X className="relative z-10 size-5 text-[#5BC9DF] transition-transform duration-200 group-hover:scale-110" />
        ) : (
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="relative z-10 size-8 transition-transform duration-200 group-hover:scale-110"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ai-holo-grad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#5BC9DF" />
                <stop offset="100%" stopColor="#389EC2" />
              </linearGradient>
              <radialGradient id="ai-core-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="55%" stopColor="#5BC9DF" />
                <stop offset="100%" stopColor="#389EC2" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Outer subtle light-pulse ring */}
            <circle
              cx="16"
              cy="16"
              r="12.5"
              stroke="url(#ai-holo-grad)"
              strokeOpacity="0.38"
              strokeWidth="1"
              strokeDasharray="12 20"
              className="ai-ring-sweep"
            />

            {/* Orbital Ring 1 */}
            <g className="ai-orbit-a">
              <ellipse
                cx="16"
                cy="16"
                rx="11.5"
                ry="4.6"
                stroke="url(#ai-holo-grad)"
                strokeWidth="1.2"
                strokeOpacity="0.85"
              />
              <circle cx="27.5" cy="16" r="1.45" fill="#5BC9DF" className="ai-orbit-particle" />
            </g>

            {/* Orbital Ring 2 */}
            <g className="ai-orbit-b">
              <ellipse
                cx="16"
                cy="16"
                rx="11.5"
                ry="4.6"
                stroke="#389EC2"
                strokeWidth="1.15"
                strokeOpacity="0.7"
              />
              <circle cx="4.5" cy="16" r="1.5" fill="#F79C23" className="ai-orbit-particle" />
            </g>

            {/* Orbital Ring 3 */}
            <g className="ai-orbit-c">
              <ellipse
                cx="16"
                cy="16"
                rx="10.2"
                ry="4.1"
                stroke="#5BC9DF"
                strokeWidth="1"
                strokeOpacity="0.5"
              />
              <circle cx="26.2" cy="16" r="1.25" fill="#5BC9DF" className="ai-orbit-particle" />
            </g>

            {/* Breathing luminous central AI core */}
            <g className="ai-core-breathe">
              <circle cx="16" cy="16" r="5" fill="url(#ai-core-glow)" opacity="0.65" />
              <circle cx="16" cy="16" r="2.6" fill="url(#ai-holo-grad)" />
              <circle cx="16" cy="16" r="1.2" fill="#FFFFFF" />
            </g>
          </svg>
        )}
      </button>
    </div>
  );
}
