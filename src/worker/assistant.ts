import { assistantInstructions, MAX_HISTORY_MESSAGES, MAX_QUESTION_LENGTH, portfolioAnswer, type ChatMessage } from "../lib/assistant";

export type AssistantEnv = { OPENAI_API_KEY?: string; OPENAI_MODEL?: string };

const MAX_BODY_BYTES = 16_000;
const REQUESTS_PER_MINUTE = 15;
const visitors = new Map<string, { count: number; expires: number }>();

function json(body: unknown, status = 200, headers: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...headers } });
}

async function readBody(request: Request): Promise<unknown> {
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) throw new RangeError();
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError();
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new RangeError();
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}

function validMessages(body: unknown): body is { messages: ChatMessage[] } {
  if (!body || typeof body !== "object" || !("messages" in body) || !Array.isArray(body.messages)) return false;
  const messages: unknown[] = body.messages;
  return messages.length > 0 && messages.length <= MAX_HISTORY_MESSAGES && messages.every((message, index) => {
    if (!message || typeof message !== "object" || !("role" in message) || !("content" in message)) return false;
    const expectedRole = index % 2 === 0 ? "user" : "assistant";
    return message.role === expectedRole && typeof message.content === "string" && message.content.trim().length > 0
      && message.content.length <= (expectedRole === "user" ? MAX_QUESTION_LENGTH : 6000);
  }) && messages.length % 2 === 1;
}

function rateLimited(request: Request) {
  const now = Date.now();
  // CF-Connecting-IP is provided by Cloudflare in production. Never use a
  // client-controlled body field or X-Forwarded-For as the rate-limit key.
  const key = request.headers.get("CF-Connecting-IP") ?? "local";
  for (const [visitor, entry] of visitors) if (entry.expires <= now) visitors.delete(visitor);
  const entry = visitors.get(key);
  if (entry) return ++entry.count > REQUESTS_PER_MINUTE;
  if (visitors.size >= 1024) return true;
  visitors.set(key, { count: 1, expires: now + 60_000 });
  return false;
}

export async function handleAssistant(request: Request, env: AssistantEnv = {}): Promise<Response> {
  const hasAI = typeof env.OPENAI_API_KEY === "string" && env.OPENAI_API_KEY.trim().length > 0;
  if (request.method === "GET") return json({ mode: hasAI ? "ai" : "portfolio" });
  if (request.method !== "POST") return json({ error: "Use POST to ask a question." }, 405, { Allow: "GET, POST" });
  const origin = request.headers.get("origin");
  if ((origin && origin !== new URL(request.url).origin) || request.headers.get("sec-fetch-site") === "cross-site") {
    return json({ error: "Please ask from Amir’s website." }, 403);
  }
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return json({ error: "Please send a JSON question." }, 415);
  }

  let body: unknown;
  try {
    body = await readBody(request);
  } catch (error) {
    return json({ error: error instanceof RangeError ? "This conversation is too long. Please start a new chat." : "That question couldn’t be read. Please try again." }, error instanceof RangeError ? 413 : 400);
  }
  if (!validMessages(body)) return json({ error: `Please send a question of up to ${MAX_QUESTION_LENGTH} characters.` }, 400);
  if (rateLimited(request)) return json({ error: "You’re sending questions quickly. Please try again in a minute." }, 429, { "Retry-After": "60" });

  // Copy only the two allowed fields; callers cannot inject provider options.
  const messages = body.messages.map(({ role, content }) => ({ role, content: content.trim() }));
  const fallback = portfolioAnswer(messages);
  if (!hasAI) return json(fallback);

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${env.OPENAI_API_KEY}` },
      body: JSON.stringify({
        model: env.OPENAI_MODEL || "gpt-4.1-mini",
        instructions: assistantInstructions(),
        input: messages,
        max_output_tokens: 500,
        store: false,
      }),
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(18_000)]),
    });
    if (!response.ok) throw new Error("Assistant provider unavailable");
    const data = await response.json() as { status?: string; output?: { type?: string; role?: string; content?: { type?: string; text?: string }[] }[] };
    const reply = data.output?.filter((item) => item.type === "message" && item.role === "assistant")
      .flatMap((item) => item.content ?? []).filter((item) => item.type === "output_text" && typeof item.text === "string")
      .map((item) => item.text).join("\n").trim();
    if (data.status !== "completed" || !reply || reply.length > 6000) throw new Error("Incomplete assistant reply");
    return json({ ...fallback, reply, mode: "ai" });
  } catch {
    // Never expose credentials, provider errors or submitted questions in logs.
    return json({ ...fallback, notice: "AI replies are temporarily unavailable. This answer comes from Amir’s portfolio." });
  }
}
