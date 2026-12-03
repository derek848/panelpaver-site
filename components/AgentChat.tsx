"use client";

import { useEffect, useRef, useState } from "react";
import { agents, type AgentId } from "@/lib/agents";

type Msg = { role: "user" | "assistant"; content: string };

const emptyHistory = () =>
  Object.fromEntries(agents.map((a) => [a.id, [] as Msg[]])) as Record<AgentId, Msg[]>;

export default function AgentChat() {
  const [active, setActive] = useState<AgentId>("general");
  const [history, setHistory] = useState<Record<AgentId, Msg[]>>(emptyHistory);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  const agent = agents.find((a) => a.id === active)!;
  const messages = history[active];

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const id = active;
    const next: Msg[] = [...history[id], { role: "user", content }];
    const set = (msgs: Msg[]) => setHistory((h) => ({ ...h, [id]: msgs }));
    set([...next, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agent: id, messages: next }),
      });
      if (!res.ok || !res.body) throw new Error(await res.text());

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        set([...next, { role: "assistant", content: reply }]);
      }
    } catch (err) {
      const msg = err instanceof Error && err.message ? err.message : "Something went wrong.";
      set([...next, { role: "assistant", content: msg }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="chat">
      <div className="agent-tabs" role="tablist" aria-label="Choose an agent">
        {agents.map((a) => (
          <button
            key={a.id}
            role="tab"
            aria-selected={a.id === active}
            className={a.id === active ? "on" : ""}
            disabled={busy && a.id !== active}
            onClick={() => setActive(a.id)}
          >
            {a.label}
          </button>
        ))}
      </div>
      <div className="chat-log" ref={logRef} role="tabpanel">
        {messages.length === 0 ? (
          <>
            <p className="agent-blurb">{agent.blurb}</p>
            <div className="suggest">
              {agent.suggestions.map((s) => (
                <button key={s} onClick={() => send(s)}>{s}</button>
              ))}
            </div>
          </>
        ) : (
          messages.map((m, i) => (
            <div key={i} className={`msg ${m.role}`}>{m.content || "…"}</div>
          ))
        )}
      </div>
      <form
        className="chat-form"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={agent.placeholder}
          aria-label="Message"
          maxLength={4000}
        />
        <button type="submit" disabled={busy || !input.trim()}>Send</button>
      </form>
    </div>
  );
}
