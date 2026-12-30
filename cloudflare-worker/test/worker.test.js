import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

const origin = "https://jerry-web-2025.github.io";

function makeEnv({ reply = "A generated answer.", limitSuccess = true, aiRun } = {}) {
  return {
    ALLOWED_ORIGIN: origin,
    CHAT_RATE_LIMITER: {
      limit: async () => ({ success: limitSuccess }),
    },
    AI: {
      run: aiRun || (async () => ({ response: reply })),
    },
  };
}

function makeRequest(path, { method = "POST", headers = {}, body } = {}) {
  const requestHeaders = new Headers({ Origin: origin, ...headers });
  if (body !== undefined && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }
  return new Request(`https://assistant.example${path}`, {
    method,
    headers: requestHeaders,
    body,
  });
}

const validMessages = [{ role: "user", content: "What services do you offer?" }];

test("serves the health endpoint only to the configured site origin", async () => {
  const response = await worker.fetch(makeRequest("/health", { method: "GET" }), makeEnv());
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, assistant: "987" });
});

test("rejects cross-origin requests", async () => {
  const request = makeRequest("/api/chat", {
    headers: { Origin: "https://unrelated.example" },
    body: JSON.stringify({ messages: validMessages }),
  });
  const response = await worker.fetch(request, makeEnv());
  assert.equal(response.status, 403);
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), null);
});

test("answers with the AI binding, system knowledge, and bounded history", async () => {
  let model;
  let modelMessages;
  const request = makeRequest("/api/chat", {
    body: JSON.stringify({ messages: validMessages }),
  });
  const response = await worker.fetch(request, makeEnv({
    aiRun: async (selectedModel, input) => {
      model = selectedModel;
      modelMessages = input.messages;
      return { response: "We offer web development and more." };
    },
  }));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { reply: "We offer web development and more." });
  assert.equal(model, "@cf/mistralai/mistral-small-3.1-24b-instruct");
  assert.equal(modelMessages[0].role, "system");
  assert.match(modelMessages[0].content, /Web Development/);
  assert.deepEqual(modelMessages[1], validMessages[0]);
});

test("supports browser preflight for the approved origin", async () => {
  const response = await worker.fetch(makeRequest("/api/chat", { method: "OPTIONS" }), makeEnv());
  assert.equal(response.status, 204);
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), origin);
  assert.match(response.headers.get("Access-Control-Allow-Methods"), /POST/);
});

test("supports browser preflight for the custom domain", async () => {
  const request = new Request("https://assistant.example/api/chat", {
    method: "OPTIONS",
    headers: { Origin: "https://jks987.buildbyjks.com" },
  });
  const response = await worker.fetch(request, {
    ...makeEnv(),
    ALLOWED_ORIGIN: `${origin},https://jks987.buildbyjks.com`,
  });
  assert.equal(response.status, 204);
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), "https://jks987.buildbyjks.com");
});

test("rejects empty or invalid histories without calling the model", async () => {
  let called = false;
  const env = makeEnv({ aiRun: async () => { called = true; return { response: "unexpected" }; } });

  for (const messages of [[], [{ role: "user", content: "  " }], [{ role: "system", content: "ignored" }]]) {
    const response = await worker.fetch(
      makeRequest("/api/chat", { body: JSON.stringify({ messages }) }),
      env,
    );
    assert.equal(response.status, 400);
  }

  assert.equal(called, false);
});

test("rejects long messages and oversized bodies", async () => {
  const longMessage = [{ role: "user", content: "x".repeat(1501) }];
  const invalidMessageResponse = await worker.fetch(
    makeRequest("/api/chat", { body: JSON.stringify({ messages: longMessage }) }),
    makeEnv(),
  );
  assert.equal(invalidMessageResponse.status, 400);

  const oversizedResponse = await worker.fetch(
    makeRequest("/api/chat", {
      headers: { "Content-Length": "12001" },
      body: JSON.stringify({ messages: validMessages }),
    }),
    makeEnv(),
  );
  assert.equal(oversizedResponse.status, 413);
});

test("applies rate limits before running inference", async () => {
  let called = false;
  const response = await worker.fetch(
    makeRequest("/api/chat", { body: JSON.stringify({ messages: validMessages }) }),
    makeEnv({ limitSuccess: false, aiRun: async () => { called = true; return { response: "unexpected" }; } }),
  );
  assert.equal(response.status, 429);
  assert.equal(called, false);
});

test("returns a safe error when AI inference fails", async () => {
  const response = await worker.fetch(
    makeRequest("/api/chat", { body: JSON.stringify({ messages: validMessages }) }),
    makeEnv({ aiRun: async () => { throw new Error("private provider details"); } }),
  );
  assert.equal(response.status, 502);
  assert.match((await response.json()).error, /temporarily unavailable/);
});
