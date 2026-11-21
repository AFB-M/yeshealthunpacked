import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BookOpen, Leaf, RotateCcw, Send, Info } from "lucide-react";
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
import { mockGuideReply } from "@/services/mock-guide";
export const Route = createFileRoute("/ask")({
  validateSearch: (s: Record<string, unknown>): { context: string | undefined } => ({
    context: typeof s["context"] === "string" ? s["context"].slice(0, 500) : undefined,
  }),
  head: () =>
    pageHead(
      "YES!Health AI Guide",
      "Ask sample questions about YES!Health and explore your place in Africa’s public health future with a transparent demonstration guide.",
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
type ChatMessage = { id: number; role: "user" | "assistant"; text: string; reference?: string };
function Ask() {
  const { context } = Route.useSearch();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const request = useRef(0);
  useEffect(
    () => () => {
      request.current++;
    },
    [],
  );
  const send = async (text: string) => {
    if (!text.trim() || busy) return;
    const token = ++request.current;
    setInput("");
    setMessages((m) => [...m, { id: token * 2, role: "user", text: text.trim() }]);
    setBusy(true);
    const reply = await mockGuideReply(text, context);
    if (request.current !== token) return;
    setMessages((m) => [
      ...m,
      { id: token * 2 + 1, role: "assistant", text: reply.text, reference: reply.reference },
    ]);
    setBusy(false);
  };
  const reset = () => {
    request.current++;
    setMessages([]);
    setInput("");
    setBusy(false);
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
          Demo guide · Prepared sample responses, not a live AI or connected knowledge base.
        </span>
      </div>
      {context && (
        <div className="notice context-banner">
          <BookOpen className="size-4" />
          <span>{context}</span>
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
                  {m.role === "assistant" ? <MessageResponse>{m.text}</MessageResponse> : m.text}
                </MessageContent>
                {m.reference && (
                  <span className="chat-reference">
                    <BookOpen className="size-3 shrink-0" />
                    {m.reference}
                  </span>
                )}
              </Message>
            ))
          )}
          {busy && (
            <Message from="assistant">
              <MessageContent>
                <Shimmer>Preparing sample guidance…</Shimmer>
              </MessageContent>
            </Message>
          )}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>
      <PromptInput className="chat-composer" onSubmit={({ text }) => send(text)}>
        <PromptInputTextarea
          placeholder="What would you like to understand about YES!Health?"
          aria-label="Message the YES!Health Guide"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <PromptInputFooter className="justify-between">
          <span className="text-xs text-muted-foreground">A little curiosity goes a long way.</span>
          <PromptInputSubmit
            status={busy ? "submitted" : "ready"}
            disabled={busy || !input.trim()}
            aria-label="Send message"
          >
            <Send className="size-4" />
          </PromptInputSubmit>
        </PromptInputFooter>
      </PromptInput>
      <p className="chat-disclaimer">
        Sample guidance may be incomplete. Refer to the official strategy. Not medical advice or an
        official Africa CDC service.
      </p>
    </main>
  );
}
