import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BookOpen, Leaf, RotateCcw, Info } from "lucide-react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { Button } from "@/components/ui/button";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { pageHead } from "@/data/strategy";
import { guideMode } from "@/services/guide";
import type { GuideCitation } from "@/services/grounding-contract";
export const Route = createFileRoute("/ask")({
  validateSearch: (s: Record<string, unknown>): { context: string | undefined } => ({
    context: typeof s["context"] === "string" ? s["context"].slice(0, 500) : undefined,
  }),
  head: () =>
    pageHead(
      "YES!Health AI Guide",
      "Ask source-grounded questions about the YES!Health Strategy, explore its objectives and understand how they relate to you.",
    ),
  component: Ask,
});
const starters = [
  "Explain YES!Health to me.",
  "What are the five strategic objectives?",
  "How can a technology student contribute?",
  "What does YES!Health say about youth-led initiatives?",
  "How can I get involved in public health?",
];
function Ask() {
  const { context } = Route.useSearch();
  const [activeContext, setActiveContext] = useState(context);
  const [input, setInput] = useState("");
  const textarea = useRef<HTMLTextAreaElement>(null);
  const { messages, status, error, sendMessage, stop, setMessages, clearError } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/guide",
      body: activeContext ? { context: activeContext } : {},
      fetch: async (input, init) => {
        const response = await fetch(input, init);
        if (!response.ok) {
          const body = (await response.json().catch(() => ({}))) as { message?: string };
          throw new Error(
            body.message ?? "The Guide couldn't connect. Please try a fresh request.",
          );
        }
        return response;
      },
    }),
  });
  const busy = status === "submitted" || status === "streaming";
  useEffect(() => {
    if (!busy) textarea.current?.focus();
  }, [busy]);
  useEffect(
    () => () => {
      void stop();
    },
    [stop],
  );
  const send = (text: string) => {
    if (!text.trim() || busy) return;
    clearError();
    setInput("");
    void sendMessage({ text: text.trim() });
    textarea.current?.focus();
  };
  const reset = () => {
    void stop();
    setMessages([]);
    setActiveContext(undefined);
    setInput("");
    clearError();
    textarea.current?.focus();
  };
  return (
    <main className="chat-page">
      <div className="chat-heading">
        <div className="flex items-center gap-3">
          <Leaf className="size-7 text-primary" />
          <h1>YES!Health AI Guide</h1>
        </div>
        <Button
          variant="ghost"
          size="icon"
          title="Clear conversation"
          aria-label="Clear conversation"
          onClick={reset}
        >
          <RotateCcw />
        </Button>
      </div>
      <p className="text-sm text-muted-foreground mt-3">
        Your guide to understanding YES!Health and exploring your place in Africa’s public health
        future.
      </p>
      <div className="notice">
        <Info className="size-4" />
        <span>
          {guideMode === "live"
            ? "Grounded in the official YES!Health Strategy · Check the cited sources."
            : "Source-grounded Guide · Verification in progress."}
        </span>
      </div>
      {activeContext && (
        <div className="notice context-banner">
          <BookOpen className="size-4" />
          <span>{activeContext}</span>
        </div>
      )}
      <Conversation className="chat-conversation">
        <ConversationContent>
          {messages.length === 0 ? (
            <div className="chat-intro">
              <div className="guide-identity">
                <Leaf strokeWidth={1.4} />
              </div>
              <h2>A healthier Africa starts with questions.</h2>
              <p>
                What are you curious about? Explore an objective, connect your skills or simply
                start with the basics.
              </p>
              <div className="starter-grid">
                {starters.map((p) => (
                  <Button key={p} variant="choice" onClick={() => send(p)} disabled={busy}>
                    {p}
                    <ArrowUpRight className="size-4 shrink-0" />
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((m) => (
              <Message key={m.id} from={m.role}>
                <MessageContent className={m.role === "user" ? "chat-user" : "chat-response"}>
                  {m.parts.map((part, index) =>
                    part.type === "text" ? (
                      m.role === "assistant" ? (
                        <MessageResponse key={index}>{part.text}</MessageResponse>
                      ) : (
                        <span key={index}>{part.text}</span>
                      )
                    ) : part.type === "reasoning" ? (
                      <details key={index} className="text-sm text-muted-foreground mb-3">
                        <summary>Reviewing the strategy</summary>
                        <MessageResponse>{part.text}</MessageResponse>
                      </details>
                    ) : null,
                  )}
                </MessageContent>
                {m.parts.map((part, index) =>
                  part.type === "data-citations" ? (
                    <div key={index} className="chat-reference flex-col items-start gap-2">
                      {(part.data as GuideCitation[]).map((citation, i) => (
                        <a
                          key={citation.id}
                          href={citation.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-start gap-2 underline underline-offset-2"
                        >
                          <BookOpen className="size-3 shrink-0 mt-1" />
                          <span>
                            [{i + 1}] {citation.title} · {citation.section} ·{" "}
                            {/^\d/.test(citation.page) ? `p. ${citation.page}` : citation.page}
                          </span>
                        </a>
                      ))}
                    </div>
                  ) : null,
                )}
              </Message>
            ))
          )}
          {busy && (
            <Message from="assistant">
              <MessageContent>
                <Shimmer>Reviewing strategy evidence…</Shimmer>
              </MessageContent>
            </Message>
          )}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>
      {error && (
        <div role="alert" className="notice text-destructive">
          {error.message}
        </div>
      )}
      <PromptInput className="chat-composer" onSubmit={({ text }) => send(text)}>
        <PromptInputTextarea
          placeholder="What would you like to understand about YES!Health?"
          aria-label="Message the YES!Health Guide"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          ref={textarea}
          autoFocus
          maxLength={2000}
        />
        <PromptInputFooter className="justify-between">
          <span className="text-xs text-muted-foreground">A little curiosity goes a long way.</span>
          <PromptInputSubmit
            status={status}
            disabled={!busy && !input.trim()}
            onStop={() => {
              void stop();
              textarea.current?.focus();
            }}
            aria-label={busy ? "Stop response" : "Send message"}
          />
        </PromptInputFooter>
      </PromptInput>
      <p className="chat-disclaimer">
        AI guidance may be incomplete. Refer to the cited strategy. Not medical advice or an
        official Africa CDC service.
      </p>
    </main>
  );
}
