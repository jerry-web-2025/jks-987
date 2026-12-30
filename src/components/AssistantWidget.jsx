import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { getLocalAssistantReply } from "../data/assistantResponses.js";

const API_URL = (import.meta.env.VITE_987_API_URL || "").trim().replace(/\/+$/, "");
const MAX_MESSAGE_LENGTH = 1500;
const SUGGESTIONS = [
  "What services does JKS.₉₈₇ offer?",
  "How can I start a project?",
  "Tell me about your projects.",
  "How do I contact the company?",
];
const INTERNAL_ROUTES = new Set(["/", "/about", "/services", "/projects", "/process", "/contact"]);
const EXTERNAL_HOSTS = new Set([
  "buildbyjks.com",
  "es2link.base44.app",
  "keah.base44.app",
  "linkedin.com",
  "my-keah.base44.app",
  "ventureledger.base44.app",
  "wa.me",
  "www.linkedin.com",
  "x.com",
]);
let messageSequence = 0;

function createMessage(role, content) {
  messageSequence += 1;
  return { id: `987-message-${Date.now()}-${messageSequence}`, role, content };
}

function renderMessage(content) {
  return content.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;

    const [, label, href] = match;
    let internalUrl;
    try {
      internalUrl = new URL(href, window.location.origin);
    } catch {
      return part;
    }

    if (internalUrl.origin === window.location.origin && INTERNAL_ROUTES.has(internalUrl.pathname)) {
      return <Link key={index} to={href}>{label}</Link>;
    }

    if (href === "mailto:support@buildbyjks.com" || href === "tel:+231773155259") {
      return <a key={index} href={href}>{label}</a>;
    }

    try {
      const url = new URL(href);
      if (url.protocol === "https:" && EXTERNAL_HOSTS.has(url.hostname)) {
        return <a key={index} href={url.href} target="_blank" rel="noopener noreferrer">{label}</a>;
      }
    } catch {
      return part;
    }

    return part;
  });
}

export default function AssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      id: "987-welcome",
      role: "assistant",
      content: "Hello, I’m 987, the JKS.₉₈₇ website assistant. I can help you explore our services, projects, process, and contact options.",
    },
  ]);
  const inputRef = useRef(null);
  const messageEndRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(closeTimerRef.current), []);

  useEffect(() => {
    if (isOpen && !isClosing) inputRef.current?.focus();
  }, [isOpen, isClosing]);

  useEffect(() => {
    if (isOpen) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      messageEndRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "end" });
    }
  }, [isOpen, isLoading, messages]);

  function openChat() {
    window.clearTimeout(closeTimerRef.current);
    setIsClosing(false);
    setIsOpen(true);
  }

  function closeChat() {
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 160);
  }

  function appendMessages(nextMessages) {
    setMessages((current) => {
      const updated = [...current, ...nextMessages];
      return updated.length > 41 ? [updated[0], ...updated.slice(-40)] : updated;
    });
  }

  async function sendMessage(rawMessage) {
    const content = rawMessage.trim();
    if (!content || content.length > MAX_MESSAGE_LENGTH || isLoading) return;

    setInput("");
    setIsLoading(true);
    appendMessages([createMessage("user", content)]);

    if (!API_URL) {
      appendMessages([createMessage("assistant", getLocalAssistantReply(content))]);
      setIsLoading(false);
      return;
    }

    const priorMessages = messages
      .filter((message) => message.id !== "987-welcome")
      .map(({ role, content: messageContent }) => ({ role, content: messageContent }));
    const recentHistory = priorMessages.slice(-7);
    if (recentHistory[0]?.role === "assistant") recentHistory.shift();
    const requestMessages = [...recentHistory, { role: "user", content }];

    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 45000);
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: requestMessages }),
        signal: controller.signal,
      });
      window.clearTimeout(timeoutId);
      const result = await response.json().catch(() => null);

      if (!response.ok || typeof result?.reply !== "string" || !result.reply.trim()) {
        throw new Error(typeof result?.error === "string" ? result.error : "The assistant could not respond.");
      }

      appendMessages([createMessage("assistant", result.reply.trim())]);
    } catch {
      appendMessages([createMessage("assistant", getLocalAssistantReply(content))]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage(input);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage(input);
    }
  }

  return (
    <div className="assistant-widget">
      {isOpen && (
        <section
          className={`assistant-panel${isClosing ? " is-closing" : ""}`}
          role="dialog"
          aria-modal="false"
          aria-labelledby="assistant-title"
        >
          <header className="assistant-header">
            <span className="assistant-avatar"><Bot size={19} aria-hidden="true" /></span>
            <span className="assistant-heading">
              <strong id="assistant-title">987</strong>
              <small>JKS.₉₈₇ website assistant</small>
            </span>
            <button className="assistant-close" type="button" onClick={closeChat} aria-label="Close 987 chat">
              <X size={19} aria-hidden="true" />
            </button>
          </header>

          <div className="assistant-messages" aria-live="polite" aria-busy={isLoading}>
            {messages.map((message) => (
              <div className={`assistant-message is-${message.role}`} key={message.id}>
                {message.role === "assistant" && <span className="assistant-message-avatar"><Bot size={14} aria-hidden="true" /></span>}
                <p>{renderMessage(message.content)}</p>
              </div>
            ))}
            {messages.length === 1 && (
              <div className="assistant-suggestions" aria-label="Suggested questions">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    type="button"
                    key={suggestion}
                    onClick={() => sendMessage(suggestion)}
                    disabled={isLoading}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
            {isLoading && (
              <div className="assistant-message is-assistant assistant-thinking" role="status">
                <span className="assistant-message-avatar"><Bot size={14} aria-hidden="true" /></span>
                <p><span /><span /><span /><span className="sr-only">987 is responding</span></p>
              </div>
            )}
            <div ref={messageEndRef} />
          </div>

          <form className="assistant-composer" onSubmit={handleSubmit}>
            <textarea
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask 987 about JKS.₉₈₇…"
              aria-label="Message 987"
              maxLength={MAX_MESSAGE_LENGTH}
              rows={2}
              disabled={isLoading}
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={!input.trim() || isLoading}
            >
              <Send size={17} aria-hidden="true" />
            </button>
            <small>Enter to send · Shift + Enter for a new line</small>
          </form>
        </section>
      )}

      <button
        className="assistant-launcher"
        type="button"
        onClick={isOpen && !isClosing ? closeChat : openChat}
        aria-label={isOpen && !isClosing ? "Close 987 chat" : "Open chat with 987"}
        aria-expanded={isOpen && !isClosing}
        aria-haspopup="dialog"
      >
        {isOpen && !isClosing ? <X size={21} aria-hidden="true" /> : <MessageCircle size={21} aria-hidden="true" />}
        <span>{isOpen && !isClosing ? "Close" : "Chat with 987"}</span>
      </button>
    </div>
  );
}
