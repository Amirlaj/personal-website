"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { MAX_HISTORY_MESSAGES, MAX_QUESTION_LENGTH, type AssistantReply, type ChatMessage } from "../lib/assistant";
import "./personal-assistant.css";

type DisplayMessage = ChatMessage & Partial<Pick<AssistantReply, "links" | "mode" | "notice">>;

const suggestions = ["What have you built?", "Tell me about your experience", "What are your skills?", "How can I get in touch?"];

function ChatIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8 8H5l-3 2v-10a9 9 0 0 1 18 0Z" /><path d="M7 10h8M7 14h5" /></svg>;
}

export default function PersonalAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<DisplayMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<"portfolio" | "ai" | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const transcript = useRef<HTMLDivElement>(null);
  const inFlight = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    input.current?.focus({ preventScroll: true });
    const controller = new AbortController();
    fetch("/api/assistant", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) return;
        const data = await response.json();
        if (data.mode === "ai" || data.mode === "portfolio") setMode(data.mode);
      }).catch(() => { /* Questions can still be sent if this status check fails. */ });
    return () => controller.abort();
  }, [open]);

  useEffect(() => () => inFlight.current?.abort(), []);

  useEffect(() => {
    const element = transcript.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [messages, pending, error, open]);

  function close() {
    dialog.current?.close();
    setOpen(false);
    launcher.current?.focus();
  }

  function reset() {
    inFlight.current?.abort();
    inFlight.current = null;
    setPending(false);
    setMessages([]);
    setDraft("");
    setError(null);
    input.current?.focus();
  }

  async function requestReply(conversation: DisplayMessage[]) {
    if (inFlight.current) return;
    const controller = new AbortController();
    inFlight.current = controller;
    setPending(true);
    setError(null);
    try {
      // Keep complete user/assistant pairs, with the latest user message last.
      // Limit both turns and bytes so long answers cannot overflow the API cap.
      let history = conversation.slice(-MAX_HISTORY_MESSAGES).map(({ role, content }) => ({ role, content }));
      while (history.length > 1 && new TextEncoder().encode(JSON.stringify({ messages: history })).length > 15_000) history = history.slice(2);
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(25_000)]),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(typeof data.error === "string" ? data.error : "Your question couldn’t be sent. Please try again.");
      if (typeof data.reply !== "string" || !Array.isArray(data.links) || !["portfolio", "ai"].includes(data.mode)) throw new Error("The reply couldn’t be read. Please try again.");
      if (controller.signal.aborted) return;
      setMessages([...conversation, { role: "assistant", content: data.reply, links: data.links, mode: data.mode, notice: data.notice }]);
    } catch (failure) {
      if (controller.signal.aborted) return;
      setError(failure instanceof Error && failure.name !== "TypeError" && failure.name !== "TimeoutError"
        ? failure.message : "I couldn’t connect just now. Please try again.");
    } finally {
      if (inFlight.current === controller) {
        inFlight.current = null;
        setPending(false);
        if (dialog.current?.open) input.current?.focus({ preventScroll: true });
      }
    }
  }

  function send(question: string) {
    const content = question.trim();
    if (!content || content.length > MAX_QUESTION_LENGTH || inFlight.current) return;
    // A new question replaces an unanswered failed request; retry resends it.
    const previous = messages.at(-1)?.role === "user" ? messages.slice(0, -1) : messages;
    const conversation: DisplayMessage[] = [...previous.slice(-38), { role: "user", content }];
    setMessages(conversation);
    setDraft("");
    void requestReply(conversation);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    send(draft);
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      send(draft);
    }
  }

  return (
    <>
      <button ref={launcher} className="assistant-launcher" type="button" aria-haspopup="dialog" aria-controls="personal-assistant" aria-expanded={open} onClick={() => setOpen(true)}>
        <ChatIcon /><span>Ask Amir</span><span className="assistant-launcher-dot" aria-hidden="true" />
      </button>

      <dialog ref={dialog} id="personal-assistant" className="assistant-dialog" aria-labelledby="assistant-title" aria-describedby="assistant-subtitle" onCancel={close} onClose={close}>
        <div className="assistant-shell">
          <div className="assistant-header">
            <span className="assistant-avatar" aria-hidden="true">AL</span>
            <div className="assistant-heading"><h2 id="assistant-title">Ask Amir</h2><p id="assistant-subtitle">My portfolio assistant</p></div>
            <button className="assistant-icon-button" type="button" onClick={reset} aria-label="Start a new conversation" title="Start over" disabled={messages.length === 0}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" /></svg>
            </button>
            <button className="assistant-icon-button" type="button" onClick={close} aria-label="Close assistant" title="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
            </button>
          </div>

          <div ref={transcript} className="assistant-transcript">
            <div className="assistant-welcome">
              <span className="assistant-eyebrow">A LITTLE MORE ABOUT ME</span>
              <h3>What would you<br />like to know?</h3>
              <p>I’m Amir’s assistant. I can help you explore his projects, experience and what he’s working towards.</p>
              {messages.length === 0 && <div className="assistant-suggestions" aria-label="Suggested questions">
                {suggestions.map((suggestion) => <button type="button" key={suggestion} onClick={() => send(suggestion)} disabled={pending}><span>{suggestion}</span><span aria-hidden="true">↗</span></button>)}
              </div>}
            </div>

            <div role="log" aria-label="Conversation with Amir’s assistant" aria-live="polite" aria-relevant="additions" className="assistant-messages">
              {messages.map((message, index) => <div className={`assistant-message assistant-message-${message.role}`} key={index}>
                <span className="assistant-message-author">{message.role === "user" ? "You" : "Amir’s assistant"}</span>
                {message.notice && <p className="assistant-notice">{message.notice}</p>}
                <p className="assistant-message-text">{message.content}</p>
                {!!message.links?.length && <div className="assistant-message-links">{message.links.map((link) => <a key={link.href} href={link.href} target={link.href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">{link.label}<span aria-hidden="true"> ↗</span></a>)}</div>}
              </div>)}
            </div>
            {pending && <p className="assistant-thinking" role="status"><span aria-hidden="true">•••</span> Finding an answer…</p>}
            {error && <div className="assistant-error" role="alert"><p>{error}</p><button type="button" onClick={() => void requestReply(messages)}>Try again</button></div>}
          </div>

          <div className="assistant-bottom">
            <form className="assistant-form" onSubmit={submit}>
              <label className="assistant-sr-only" htmlFor="assistant-question">Ask about Amir</label>
              <textarea ref={input} id="assistant-question" placeholder="Ask about me or my work…" value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={onKeyDown} rows={1} maxLength={MAX_QUESTION_LENGTH} readOnly={pending} aria-describedby="assistant-disclosure" />
              <button className="assistant-send" type="submit" disabled={!draft.trim() || pending} aria-label="Send question"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6" /></svg></button>
            </form>
            <p id="assistant-disclosure" className="assistant-disclosure">{mode === "ai" ? "AI replies may be inaccurate. Questions are sent to OpenAI." : "Answers from my portfolio. Not a live chat."}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
