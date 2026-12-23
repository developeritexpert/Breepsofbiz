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
  /(info@breepsofbiz\.com|\+91\s?\d{5}\s?\d{5}|\/(?:#services|services\/[a-z0-9-]+|courses(?:\/[a-z0-9-]+)?|projects|about|contact)\b)/gi;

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

    if (part === "/#services") {
      return (
        <Link key={idx} to="/" hash="services" className={linkCls}>
          {part}
        </Link>
      );
    }

    if (part.startsWith("/services/")) {
      const slug = part.slice("/services/".length);
      return (
        <Link key={idx} to="/services/$slug" params={{ slug }} className={linkCls}>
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

export type ChatLauncherPhase =
  | "orb"
  | "robo"
  | "greet"
  | "bubble-out"
  | "robo-out";

const LAUNCHER_DURATIONS: Record<ChatLauncherPhase, number> = {
  orb: 1600,
  robo: 450,
  greet: 3000,
  "bubble-out": 450,
  "robo-out": 400,
};

const NEXT_LAUNCHER_PHASE: Record<ChatLauncherPhase, ChatLauncherPhase> = {
  orb: "robo",
  robo: "greet",
  greet: "bubble-out",
  "bubble-out": "robo-out",
  "robo-out": "orb",
};

export function ChatWidget() {
  const initial = useRef<StoredSession | null>(null);
  if (!initial.current) {
    initial.current = loadSession();
  }

  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<ChatLauncherPhase>("orb");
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
    endRef.current?.scrollIntoView?.({ behavior: "smooth" });
  }, [messages, typing, open]);

  // Focus input when opened.
  useEffect(() => {
    if (open) {
      textareaRef.current?.focus();
    } else {
      setPhase("orb");
    }
  }, [open]);

  // Continuous sequential launcher cycle: orb -> robo -> wave + bubble -> bubble exits -> robo exits -> orb
  useEffect(() => {
    if (open) return;
    const timer = window.setTimeout(() => {
      setPhase((prev) => NEXT_LAUNCHER_PHASE[prev]);
    }, LAUNCHER_DURATIONS[phase]);
    return () => window.clearTimeout(timer);
  }, [open, phase]);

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

      {/* Floating launcher: Orbital icon <-> 3D Robo raising hand + formal speech bubble */}
      <div className="relative flex items-end justify-end">
        {!open && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Hello! Ask about your AI & digital journey — open assistant"
            data-testid="chat-robo-bubble"
            style={{
              opacity: phase === "greet" ? 1 : 0,
              transform:
                phase === "greet"
                  ? "translate3d(0, 0, 0) scale(1)"
                  : "translate3d(10px, 4px, 0) scale(0.86)",
              pointerEvents: phase === "greet" ? "auto" : "none",
              transition:
                "opacity 320ms ease, transform 360ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="group absolute bottom-1.5 right-full mr-3 w-max max-w-[calc(100vw-6.5rem)] rounded-[8px] rounded-br-[2px] border border-[#5BC9DF]/35 bg-[#0D141A]/95 px-2.5 py-1.5 text-left text-white shadow-[0_10px_24px_-8px_rgba(2,8,20,0.55)] backdrop-blur-sm hover:border-[#5BC9DF]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5BC9DF] sm:max-w-[185px]"
          >
            <span className="block text-[10px] font-bold tracking-wide text-[#5BC9DF]">
              Hello!
            </span>
            <span className="mt-0.5 block text-[10.5px] font-medium leading-snug text-white/95">
              Ask about your AI &amp; digital journey.
            </span>
          </button>
        )}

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

          {/* Accessible hover / focus tooltip when opened or hovered */}
          <span
            role="tooltip"
            className="pointer-events-none absolute bottom-full right-0 mb-2 hidden whitespace-nowrap rounded-lg border border-[#5BC9DF]/25 bg-[#111820] px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
          >
            {open ? "Close AI Assistant" : "Chat with AI"}
          </span>

          {open ? (
            <X className="relative z-10 size-5 text-[#5BC9DF] transition-transform duration-200 group-hover:scale-110" />
          ) : (
            <span className="relative z-10 block size-[54px]" aria-hidden="true">
              {/* Stage A: Default Orbital AI Icon */}
              <span
                data-testid="chat-orb-stage"
                style={{
                  opacity: phase === "orb" ? 1 : 0,
                  transform:
                    phase === "orb"
                      ? "translate3d(0, 0, 0) scale(1)"
                      : "translate3d(0, 0, 0) scale(0.55)",
                  transition:
                    "opacity 320ms ease, transform 360ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="absolute inset-0 grid place-items-center"
              >
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  className="size-8 transition-transform duration-200 group-hover:scale-110"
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
                    <circle cx="27.5" cy="16" r="1.45" fill="#5BC9DF" />
                  </g>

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
                    <circle cx="4.5" cy="16" r="1.5" fill="#F79C23" />
                  </g>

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
                    <circle cx="26.2" cy="16" r="1.25" fill="#5BC9DF" />
                  </g>

                  <g className="ai-core-breathe">
                    <circle cx="16" cy="16" r="5" fill="url(#ai-core-glow)" opacity="0.65" />
                    <circle cx="16" cy="16" r="2.6" fill="url(#ai-holo-grad)" />
                    <circle cx="16" cy="16" r="1.2" fill="#FFFFFF" />
                  </g>
                </svg>
              </span>

              {/* Stage B: Compact 3D Silver-White Mini Robo replacing the icon */}
              <span
                data-testid="chat-robo-stage"
                style={{
                  opacity:
                    phase === "robo" ||
                    phase === "greet" ||
                    phase === "bubble-out"
                      ? 1
                      : 0,
                  transform:
                    phase === "robo" ||
                    phase === "greet" ||
                    phase === "bubble-out"
                      ? "translate3d(0, 0, 0) scale(1)"
                      : "translate3d(0, 8px, 0) scale(0.55)",
                  transition:
                    "opacity 320ms ease, transform 360ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="absolute inset-0 block size-[54px]"
              >
                {/* Main body SVG */}
                <svg viewBox="0 0 54 54" fill="none" className="size-[54px]">
                  <defs>
                    <radialGradient id="robo-head-grad" cx="40%" cy="28%" r="68%">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="55%" stopColor="#DCE6F0" />
                      <stop offset="100%" stopColor="#8CA4BD" />
                    </radialGradient>
                    <linearGradient id="robo-body-grad" x1="16" y1="30" x2="38" y2="50" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#9FB4CA" />
                      <stop offset="45%" stopColor="#FFFFFF" />
                      <stop offset="100%" stopColor="#9AB0C6" />
                    </linearGradient>
                    <linearGradient id="robo-arm-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="100%" stopColor="#9BB1C7" />
                    </linearGradient>
                  </defs>

                  {/* Right relaxed arm */}
                  <g>
                    <ellipse
                      cx="40"
                      cy="36"
                      rx="2.3"
                      ry="3.1"
                      transform="rotate(-20 40 36)"
                      fill="url(#robo-arm-grad)"
                    />
                    <circle cx="41.3" cy="39.5" r="1.5" fill="#0B131D" />
                    <path
                      d="M41.4 40L42.5 44.8"
                      stroke="url(#robo-arm-grad)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <circle cx="42.6" cy="45.4" r="1.5" fill="#DDE6F0" />
                  </g>

                  {/* Tapered 3D white torso */}
                  <path
                    d="M18 31.2C18 29.6 36 29.6 36 31.2L32.8 46.8C32.1 49.5 29.5 51.2 27 51.2C24.5 51.2 21.9 49.5 21.2 46.8L18 31.2Z"
                    fill="url(#robo-body-grad)"
                  />

                  {/* Subtle dark lower contours */}
                  <path
                    d="M20.3 42.2L21.2 46.8C21.5 48.1 22.3 49.2 23.4 49.9"
                    stroke="#0B131D"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M33.7 42.2L32.8 46.8C32.5 48.1 31.7 49.2 30.6 49.9"
                    stroke="#0B131D"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />

                  {/* Blue emblem on chest */}
                  <path
                    d="M25.2 36.2H27.7C29 36.2 29.9 37 29.9 38.2C29.9 39.4 29 40.3 27.7 40.3H25.2V36.2Z"
                    stroke="#0F65A8"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <circle cx="26.6" cy="38.2" r="0.7" fill="#38C6F4" />

                  {/* Dark neck ring */}
                  <rect x="19.5" y="27.8" width="15" height="3.8" rx="1.9" fill="#09111A" />

                  {/* Dark ear pods */}
                  <rect x="7.8" y="13.8" width="4.4" height="10" rx="2.2" fill="#09111A" />
                  <rect x="41.8" y="13.8" width="4.4" height="10" rx="2.2" fill="#09111A" />
                  <circle cx="9.4" cy="16.2" r="0.85" fill="#5BC9DF" opacity="0.85" />
                  <circle cx="44.6" cy="16.2" r="0.85" fill="#5BC9DF" opacity="0.85" />

                  {/* Glossy 3D capsule head */}
                  <rect
                    x="10.5"
                    y="6"
                    width="33"
                    height="23.5"
                    rx="11.75"
                    fill="url(#robo-head-grad)"
                  />

                  {/* Black visor */}
                  <rect x="14" y="10" width="26" height="16" rx="8" fill="#05090F" />

                  {/* Cyan outline eyes + smile */}
                  <g className="ai-robo-blink">
                    <circle cx="22.2" cy="17" r="3" stroke="#38C6F4" strokeWidth="1.5" />
                    <circle cx="31.8" cy="17" r="3" stroke="#38C6F4" strokeWidth="1.5" />
                  </g>
                  <path
                    d="M24.6 22C26 23.4 28 23.4 29.4 22"
                    stroke="#38C6F4"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Separate root SVG overlay for waving left arm */}
                <svg
                  viewBox="0 0 54 54"
                  fill="none"
                  data-testid="chat-robo-arm"
                  style={{
                    transformOrigin: "27.78% 62.96%",
                    transform:
                      phase === "greet" ? "rotate(102deg)" : "rotate(0deg)",
                    transition:
                      "transform 380ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className={`pointer-events-none absolute inset-0 size-[54px] ${
                    phase === "greet" ? "ai-arm-waving" : ""
                  }`}
                >
                  <ellipse
                    cx="14"
                    cy="36"
                    rx="2.3"
                    ry="3.1"
                    transform="rotate(20 14 36)"
                    fill="#E5EDF5"
                  />
                  <circle cx="12.5" cy="39.5" r="1.5" fill="#0B131D" />
                  <path
                    d="M12.3 40L10.8 45.2"
                    stroke="#D6E2EE"
                    strokeWidth="3.1"
                    strokeLinecap="round"
                  />
                  <circle cx="10.6" cy="45.8" r="1.6" fill="#FFFFFF" />
                </svg>
              </span>
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
