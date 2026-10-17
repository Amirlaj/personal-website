"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { MAX_HISTORY_MESSAGES, MAX_QUESTION_LENGTH, type AssistantReply, type ChatMessage } from "../lib/assistant";
import AssistantCharacter from "./assistant-character";
import "./personal-assistant.css";

type DisplayMessage = ChatMessage & Partial<Pick<AssistantReply, "links" | "mode" | "notice">>;

const suggestions = [
  { label: "Projects", question: "What has Amir built?" },
  { label: "Experience", question: "Tell me about Amir’s experience" },
  { label: "Contact", question: "How can I contact Amir?" },
];

export default function PersonalAssistant() {
  const [open, setOpen] = useState(false);
  const [greetingVisible, setGreetingVisible] = useState(true);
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

  function openAssistant() {
    setGreetingVisible(false);
    setOpen(true);
  }

  function dismissGreeting() {
    setGreetingVisible(false);
    launcher.current?.focus({ preventScroll: true });
  }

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
      {greetingVisible && <aside className="assistant-greeting" aria-label="Welcome from Amir’s assistant">
        <button className="assistant-icon-button assistant-greeting-dismiss" type="button" aria-label="Dismiss welcome message" onClick={dismissGreeting}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
        <p className="assistant-greeting-hello">Hi! <span aria-hidden="true">👋</span></p>
        <p id="assistant-greeting-message">I’m Amir’s new personal assistant. I can help you explore his projects. Any questions?</p>
        <button className="assistant-greeting-action" type="button" aria-haspopup="dialog" aria-controls="personal-assistant" onClick={openAssistant}>Ask a question <span aria-hidden="true">↗</span></button>
      </aside>}

      <button ref={launcher} className="assistant-launcher" type="button" aria-label="Open Amir’s assistant" aria-describedby={greetingVisible ? "assistant-greeting-message" : undefined} aria-haspopup="dialog" aria-controls="personal-assistant" aria-expanded={open} onClick={openAssistant}>
        <AssistantCharacter />
      </button>

      <dialog ref={dialog} id="personal-assistant" className="assistant-dialog" aria-labelledby="assistant-title" aria-describedby="assistant-disclosure" onCancel={close} onClose={close}>
        <div className="assistant-shell">
          <div className="assistant-header">
            <span className="assistant-avatar"><AssistantCharacter /></span>
            <div className="assistant-heading"><h2 id="assistant-title">Amir’s assistant</h2></div>
            {messages.length > 0 && <button className="assistant-reset" type="button" onClick={reset}>New chat</button>}
            <button className="assistant-icon-button" type="button" onClick={close} aria-label="Close assistant" title="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
            </button>
          </div>

          <div ref={transcript} className={`assistant-transcript${messages.length === 0 ? " assistant-transcript-empty" : ""}`}>
            {messages.length === 0 && <div className="assistant-welcome">
              <h3>Hi there.</h3>
              <p>Ask me about Amir’s projects or experience.</p>
              <div className="assistant-suggestions" aria-label="Suggested topics">
                {suggestions.map(({ label, question }) => <button type="button" key={label} onClick={() => send(question)} disabled={pending}>{label}</button>)}
              </div>
            </div>}

            <div role="log" aria-label="Conversation with Amir’s assistant" aria-live="polite" aria-relevant="additions" className="assistant-messages">
              {messages.map((message, index) => <div className={`assistant-message assistant-message-${message.role}`} key={index}>
                <span className="assistant-message-author">{message.role === "user" ? "You" : "Assistant"}</span>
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
              <textarea ref={input} id="assistant-question" placeholder="Ask a question…" value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={onKeyDown} rows={1} maxLength={MAX_QUESTION_LENGTH} readOnly={pending} aria-describedby="assistant-disclosure" />
              <button className="assistant-send" type="submit" disabled={!draft.trim() || pending} aria-label="Send question"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6" /></svg></button>
            </form>
            <p id="assistant-disclosure" className="assistant-disclosure">{mode === "ai" ? "AI replies may be inaccurate. Questions are sent to OpenAI." : "Portfolio answers · Not a live chat"}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
