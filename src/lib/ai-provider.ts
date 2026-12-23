import { generateBotResponse, type ChatContextState } from "@/lib/chatbot-engine";

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface AssistantReplyResult {
  reply: string;
  context: ChatContextState;
  suggestions?: string[] | undefined;
  source: "ai-api" | "local-kb";
}

interface ChatApiResponse {
  reply?: string;
  suggestions?: string[];
}

const CHAT_API_ENDPOINT = "/api/chat";
const REQUEST_TIMEOUT_MS = 6000;

/**
 * Requests an assistant reply from a configured server-side AI endpoint (/api/chat).
 * When no backend AI endpoint is deployed, falls back to the local website-aware
 * rule-based engine grounded in src/lib/chatbot-knowledge.ts.
 */
export async function requestAssistantReply(params: {
  message: string;
  history: ChatTurn[];
  context: ChatContextState;
}): Promise<AssistantReplyResult> {
  const { message, history, context } = params;

  if (typeof fetch !== "undefined") {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(CHAT_API_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          history: history.slice(-8),
        }),
        signal: controller.signal,
      });

      if (response.ok) {
        const contentType = response.headers.get("content-type") ?? "";
        if (contentType.includes("application/json")) {
          const data = (await response.json()) as ChatApiResponse;
          if (typeof data.reply === "string" && data.reply.trim().length > 0) {
            return {
              reply: data.reply.trim(),
              context,
              suggestions: Array.isArray(data.suggestions) ? data.suggestions : undefined,
              source: "ai-api",
            };
          }
        }
      }
    } catch {
      // No backend AI endpoint deployed or request timed out; fall back to local KB engine.
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  const local = generateBotResponse(message, context);
  return {
    reply: local.reply,
    context: local.context,
    suggestions: local.suggestions,
    source: "local-kb",
  };
}
