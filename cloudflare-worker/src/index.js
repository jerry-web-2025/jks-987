import { SYSTEM_PROMPT } from "./knowledge.js";

const MODEL = "@cf/mistralai/mistral-small-3.1-24b-instruct";
const MAX_BODY_BYTES = 12_000;
const MAX_MESSAGE_LENGTH = 1_500;
const MAX_HISTORY_LENGTH = 8;
const MAX_HISTORY_CHARS = 8_500;

function jsonResponse(payload, status, origin) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    Vary: "Origin",
  });

  if (origin) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    headers.set("Access-Control-Allow-Headers", "Content-Type");
    headers.set("Access-Control-Max-Age", "600");
  }

  return new Response(JSON.stringify(payload), { status, headers });
}

function validMessages(value) {
  if (!Array.isArray(value) || value.length < 1 || value.length > MAX_HISTORY_LENGTH) {
    return false;
  }

  let totalLength = 0;
  let previousRole = "assistant";

  for (const message of value) {
    if (
      !message ||
      typeof message !== "object" ||
      Array.isArray(message) ||
      !["user", "assistant"].includes(message.role) ||
      typeof message.content !== "string"
    ) {
      return false;
    }

    const content = message.content.trim();
    if (!content || content.length > MAX_MESSAGE_LENGTH || message.role === previousRole) {
      return false;
    }

    totalLength += content.length;
    previousRole = message.role;
  }

  return previousRole === "user" && totalLength <= MAX_HISTORY_CHARS;
}

function requestOrigin(request, env) {
  const origin = request.headers.get("Origin");
  const allowedOrigins = env.ALLOWED_ORIGIN?.split(",").map((value) => value.trim()) ?? [];
  if (!origin || !allowedOrigins.includes(origin)) {
    return null;
  }
  return origin;
}

export default {
  async fetch(request, env) {
    const origin = requestOrigin(request, env);
    if (!origin) {
      return jsonResponse({ error: "This website is not allowed to use the assistant." }, 403);
    }

    const url = new URL(request.url);
    if (request.method === "OPTIONS" && url.pathname === "/api/chat") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "600",
          "Cache-Control": "no-store",
          Vary: "Origin",
        },
      });
    }

    if (request.method === "GET" && url.pathname === "/health") {
      return jsonResponse({ ok: true, assistant: "987" }, 200, origin);
    }

    if (url.pathname !== "/api/chat") {
      return jsonResponse({ error: "Not found." }, 404, origin);
    }

    if (request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed." }, 405, origin);
    }

    if (!request.headers.get("Content-Type")?.toLowerCase().startsWith("application/json")) {
      return jsonResponse({ error: "Content-Type must be application/json." }, 415, origin);
    }

    const contentLength = Number(request.headers.get("Content-Length"));
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return jsonResponse({ error: "The message is too large." }, 413, origin);
    }

    let rawBody;
    try {
      rawBody = await request.text();
    } catch {
      return jsonResponse({ error: "The request body could not be read." }, 400, origin);
    }

    if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
      return jsonResponse({ error: "The message is too large." }, 413, origin);
    }

    let payload;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return jsonResponse({ error: "The request body must be valid JSON." }, 400, origin);
    }

    if (!payload || typeof payload !== "object" || Array.isArray(payload) || !validMessages(payload.messages)) {
      return jsonResponse({ error: "Send a valid, non-empty message and a short conversation history." }, 400, origin);
    }

    if (!env.CHAT_RATE_LIMITER || !env.AI) {
      return jsonResponse({ error: "The assistant is not configured yet." }, 503, origin);
    }

    let rateLimit;
    try {
      rateLimit = await env.CHAT_RATE_LIMITER.limit({
        key: request.headers.get("CF-Connecting-IP") || "local-development",
      });
    } catch {
      return jsonResponse({ error: "The assistant is temporarily unavailable. Please try again shortly." }, 503, origin);
    }

    if (!rateLimit.success) {
      return jsonResponse({ error: "You have sent messages too quickly. Please wait a minute and try again." }, 429, origin);
    }

    try {
      const result = await env.AI.run(MODEL, {
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...payload.messages],
        max_tokens: 320,
        temperature: 0.3,
      });
      const reply = typeof result?.response === "string" ? result.response.trim() : "";

      if (!reply) {
        return jsonResponse({ error: "987 could not create a response. Please try again." }, 502, origin);
      }

      return jsonResponse({ reply }, 200, origin);
    } catch {
      return jsonResponse({ error: "987 is temporarily unavailable. Please try again shortly." }, 502, origin);
    }
  },
};
