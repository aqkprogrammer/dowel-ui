"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";

import {
  Conversation,
  ConversationMessages,
  ConversationScrollButton,
} from "@/components/ai-conversation";
import { Message, MessageBody, MessageFooter, MessageTimestamp } from "@/components/ai-message";
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
} from "@/components/ai-prompt-input";
import { Badge } from "@/components/badge";
import { Button } from "@/components/button";
import { Label } from "@/components/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/select";
import { Switch } from "@/components/switch";
import { Toggle } from "@/components/toggle";
import { VoiceState, type VoiceStateKind } from "@/components/voice-state";
import { cn } from "@/lib/utils";

/**
 * A whole voice assistant screen: the scene that shows what the assistant is
 * doing, the words being said under it, the controls a call needs, and the
 * transcript beside it.
 *
 * A voice interface has no page to read back, so everything here answers one
 * of three questions a person keeps asking during a call. "Is it hearing me?"
 * is the stage and the step it has reached. "What did it think I said?" is the
 * caption and the transcript. "How do I stop it?" is a mute, an interrupt and
 * an end button that are always in the same place.
 *
 * It holds no audio and opens no microphone. `state`, `level`, the caption and
 * the turns come from whatever speech stack is in use; every control reports
 * out through a callback. State changes are announced once, by the stage: the
 * caption and the transcript are never live regions, because an assistant that
 * is already speaking aloud must not also be read aloud.
 */

export interface VoiceTurn {
  id: string;
  from: "user" | "assistant";
  content: string;
  /** Machine-readable time of the turn. */
  at?: string;
  /** Human label, e.g. "0:42" into the call or "2 min ago". */
  label?: string;
  /** Still being transcribed: shown with a trailing ellipsis. */
  partial?: boolean;
}

export interface VoiceOption {
  id: string;
  name: string;
  /** e.g. "Warm, measured". */
  description?: string;
}

export type VoiceConnection = "connected" | "reconnecting" | "offline";

export interface VoiceAssistantBlockProps {
  /** The assistant's name, as the page heading. */
  name?: string;
  /** What the assistant is doing right now. */
  state: VoiceStateKind;
  /** How loud the input or output is, 0–1, from the speech stack. */
  level?: number;
  /** A call is in progress. Off, the stage rests and the main button starts one. */
  active?: boolean;
  connection?: VoiceConnection;
  /** Seconds since the call began. */
  elapsed?: number;
  /** The words being said right now, by either side. */
  caption?: string;
  /** The conversation so far. */
  turns: VoiceTurn[];
  onStart?: () => void;
  onEnd?: () => void;
  muted?: boolean;
  onMutedChange?: (muted: boolean) => void;
  /** Offered while the assistant is speaking. */
  onInterrupt?: () => void;
  noiseFilter?: boolean;
  onNoiseFilterChange?: (enabled: boolean) => void;
  voices?: VoiceOption[];
  voice?: string;
  onVoiceChange?: (voice: string) => void;
  /** Given, a message can be typed instead of spoken. */
  onSend?: (message: string) => void;
  /** Things to try, shown before the first turn. */
  suggestions?: string[];
  /** Defaults to `onSend`. */
  onSuggestion?: (suggestion: string) => void;
  /** Anything else for the top bar — a settings link, a share button. */
  headerActions?: ReactNode;
  className?: string;
}

/** The steps a turn passes through, in order. */
const STEPS = [
  { id: "connecting", label: "Connect" },
  { id: "listening", label: "Listen" },
  { id: "transcribing", label: "Transcribe" },
  { id: "thinking", label: "Think" },
  { id: "speaking", label: "Speak" },
] as const;

/** Which step each state belongs to: three of them are a kind of another. */
const STEP_OF: Record<VoiceStateKind, (typeof STEPS)[number]["id"]> = {
  connecting: "connecting",
  listening: "listening",
  recording: "listening",
  "noise-filter": "listening",
  transcribing: "transcribing",
  sending: "thinking",
  thinking: "thinking",
  speaking: "speaking",
};

const CONNECTION: Record<
  VoiceConnection,
  { label: string; variant: "success" | "warning" | "destructive" }
> = {
  connected: { label: "Connected", variant: "success" },
  reconnecting: { label: "Reconnecting", variant: "warning" },
  offline: { label: "Offline", variant: "destructive" },
};

/** Seconds as m:ss, and as the duration a `<time>` element wants. */
function clock(seconds: number) {
  const whole = Math.max(0, Math.floor(seconds));
  return {
    text: `${String(Math.floor(whole / 60))}:${String(whole % 60).padStart(2, "0")}`,
    duration: `PT${String(whole)}S`,
  };
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function VoiceAssistantBlock({
  name = "Voice assistant",
  state,
  level,
  active = true,
  connection = "connected",
  elapsed,
  caption,
  turns,
  onStart,
  onEnd,
  muted = false,
  onMutedChange,
  onInterrupt,
  noiseFilter = false,
  onNoiseFilterChange,
  voices,
  voice,
  onVoiceChange,
  onSend,
  suggestions = [],
  onSuggestion,
  headerActions,
  className,
}: VoiceAssistantBlockProps) {
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const headingId = useId();
  const filterId = useId();
  const composerId = useId();

  const live = active && connection === "connected";
  const time = elapsed === undefined ? null : clock(elapsed);
  const suggest = onSuggestion ?? onSend;

  // What the stage shows. It only plays a state while there is a call to be
  // in one; otherwise it rests on a quiet line and says why.
  const stage: { state: VoiceStateKind; level?: number; label?: string } = !active
    ? { state: "listening", level: 0, label: "Ready when you are" }
    : connection === "offline"
      ? { state: "listening", level: 0, label: "Offline" }
      : connection === "reconnecting"
        ? { state: "connecting", label: "Reconnecting" }
        : muted && STEP_OF[state] === "listening"
          ? { state, level: 0, label: "Microphone muted" }
          : { state, level };

  const currentStep = !active
    ? undefined
    : connection === "reconnecting"
      ? "connecting"
      : connection === "offline"
        ? undefined
        : STEP_OF[state];
  const currentIndex = STEPS.findIndex((step) => step.id === currentStep);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onSend?.(trimmed);
    setDraft("");
  }

  return (
    <section
      aria-labelledby={headingId}
      data-slot="voice-assistant"
      className={cn(
        "flex h-full min-h-0 w-full flex-col bg-background text-foreground",
        className,
      )}
    >
      <header className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-border px-4 py-2.5">
        <h1 id={headingId} className="min-w-0 truncate text-sm font-semibold">
          {name}
        </h1>
        {/* In words, not only in colour. */}
        <Badge variant={CONNECTION[connection].variant} size="sm">
          {CONNECTION[connection].label}
        </Badge>
        {active && time ? (
          <span className="text-sm text-muted-foreground tabular-nums">
            <span className="sr-only">Call time </span>
            <time dateTime={time.duration}>{time.text}</time>
          </span>
        ) : null}

        <div className="ms-auto flex items-center gap-2">
          {voices && voices.length > 0 ? (
            <Select value={voice} onValueChange={onVoiceChange}>
              <SelectTrigger aria-label="Voice" triggerSize="sm" className="w-36">
                <SelectValue placeholder="Voice" />
              </SelectTrigger>
              <SelectContent>
                {voices.map((option) => (
                  <SelectItem key={option.id} value={option.id}>
                    {option.name}
                    {option.description ? (
                      <span className="ms-2 text-xs text-muted-foreground">
                        {option.description}
                      </span>
                    ) : null}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : null}
          {headerActions}
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-5 sm:px-8">
            <div className="mx-auto my-auto flex w-full max-w-xl flex-col items-center gap-4">
              {/* Where the turn has got to. The stage says the same thing as a
                  picture; this says it as a position in a sequence. */}
              <ol
                aria-label="Turn progress"
                className="flex w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs"
              >
                {STEPS.map((step, index) => {
                  const current = index === currentIndex;
                  const done = currentIndex > index;
                  return (
                    <li
                      key={step.id}
                      aria-current={current ? "step" : undefined}
                      data-current={current ? "" : undefined}
                      className={cn(
                        "flex items-center gap-2",
                        current
                          ? "font-semibold text-foreground"
                          : done
                            ? "text-foreground"
                            : "text-muted-foreground",
                      )}
                    >
                      {index > 0 ? (
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-px w-4 sm:w-6",
                            done || current ? "bg-primary" : "bg-border",
                          )}
                        />
                      ) : null}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "rounded-full",
                          current
                            ? "size-2 bg-primary ring-4 ring-primary/20"
                            : done
                              ? "size-1.5 bg-primary"
                              : "size-1.5 bg-border-strong",
                        )}
                      />
                      {step.label}
                    </li>
                  );
                })}
              </ol>

              <VoiceState
                state={stage.state}
                level={stage.level}
                label={stage.label}
                size="lg"
                // In the markup, for anything that reads it rather than the
                // canvas: a stage at rest says so.
                data-rest={stage.level === 0 ? "" : undefined}
                className="w-full"
              />

              {/* The words, as they are said. Not a live region: the assistant
                  is already speaking them aloud. */}
              <p
                data-slot="voice-assistant-caption"
                className={cn(
                  "min-h-[2lh] max-w-prose text-center text-lg text-balance",
                  caption ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {caption ??
                  (live && !muted && currentStep === "listening"
                    ? "Go ahead, I'm listening."
                    : "")}
              </p>

              {turns.length === 0 && suggestions.length > 0 && suggest ? (
                <ul aria-label="Things to try" className="flex flex-wrap justify-center gap-2">
                  {suggestions.map((suggestion) => (
                    <li key={suggestion}>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="rounded-full"
                        onClick={() => {
                          suggest(suggestion);
                        }}
                      >
                        {suggestion}
                      </Button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>

          {/* Outside the part that scrolls, so the way to stop a call is
              always where it was. */}
          <div className="mx-auto flex w-full max-w-xl shrink-0 flex-col items-center gap-3 px-4 pt-1 pb-5 sm:px-8">
            <div
              role="group"
              aria-label="Call controls"
              className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-border bg-card p-2 shadow-sm"
            >
              {onMutedChange ? (
                <Toggle
                  variant="outline"
                  size="lg"
                  pressed={muted}
                  onPressedChange={onMutedChange}
                  disabled={!active}
                  aria-label="Mute microphone"
                >
                  <Icon>
                    <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z" />
                    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
                    {muted ? <path d="M4 4l16 16" /> : null}
                  </Icon>
                  {/* Always "Mute": the name a voice-control user says has to
                      be on screen, and aria-pressed already says it is on. */}
                  Mute
                </Toggle>
              ) : null}

              {active && onInterrupt && state === "speaking" && connection === "connected" ? (
                <Button type="button" variant="outline" size="lg" onClick={onInterrupt}>
                  <Icon>
                    <rect x="7" y="7" width="10" height="10" rx="1.5" />
                  </Icon>
                  Interrupt
                </Button>
              ) : null}

              {onSend ? (
                <Toggle
                  variant="outline"
                  size="lg"
                  pressed={typing}
                  onPressedChange={setTyping}
                  aria-controls={typing ? composerId : undefined}
                  aria-label="Type a message"
                >
                  <Icon>
                    <rect x="3" y="6" width="18" height="12" rx="2" />
                    <path d="M7 10h.01M11 10h.01M15 10h.01M8 14h8" />
                  </Icon>
                  Type
                </Toggle>
              ) : null}

              {active ? (
                onEnd ? (
                  <Button type="button" variant="destructive" size="lg" onClick={onEnd}>
                    <Icon>
                      <path d="M6 6l12 12M18 6L6 18" />
                    </Icon>
                    End
                  </Button>
                ) : null
              ) : onStart ? (
                <Button type="button" size="lg" onClick={onStart}>
                  <Icon>
                    <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z" />
                    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
                  </Icon>
                  Start conversation
                </Button>
              ) : null}
            </div>

            {onNoiseFilterChange ? (
              <div className="flex items-center gap-2">
                <Switch
                  id={filterId}
                  checked={noiseFilter}
                  onCheckedChange={onNoiseFilterChange}
                />
                <Label htmlFor={filterId} className="text-sm text-muted-foreground">
                  Filter background noise
                </Label>
              </div>
            ) : null}

            {onSend && typing ? (
              <PromptInput id={composerId} onSubmit={handleSubmit} className="w-full">
                <PromptInputTextarea
                  aria-label="Message"
                  placeholder="Type instead of speaking…"
                  value={draft}
                  onChange={(event) => {
                    setDraft(event.target.value);
                  }}
                />
                <PromptInputToolbar>
                  <PromptInputSubmit />
                </PromptInputToolbar>
              </PromptInput>
            ) : null}
          </div>
        </div>

        {/*
          A complementary landmark with a name, so it can be jumped to and
          skipped: it is the record of the call, not the call.
        */}
        <aside
          aria-label="Transcript"
          className="flex max-h-56 min-h-0 w-full shrink-0 flex-col border-t border-border sm:max-h-80 lg:max-h-none lg:w-80 lg:border-s lg:border-t-0 xl:w-96"
        >
          <h2 className="px-4 pt-4 pb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Transcript
          </h2>
          {turns.length === 0 ? (
            <p className="px-4 pb-4 text-sm text-muted-foreground">
              Nothing said yet. What you and the assistant say appears here, turn by turn.
            </p>
          ) : (
            <Conversation label="Transcript turns" className="min-h-0 flex-1">
              <ConversationMessages>
                {turns.map((turn) => (
                  <Message key={turn.id} from={turn.from}>
                    <MessageBody from={turn.from} className="min-w-0">
                      {turn.content}
                      {turn.partial ? <span aria-hidden="true">…</span> : null}
                      {turn.label ? (
                        <MessageFooter>
                          {/* The muted tone is for the page; on a user's
                              bubble it falls under 4.5:1. */}
                          <MessageTimestamp
                            dateTime={turn.at}
                            className={
                              turn.from === "user" ? "text-primary-foreground" : undefined
                            }
                          >
                            {turn.label}
                          </MessageTimestamp>
                        </MessageFooter>
                      ) : null}
                    </MessageBody>
                  </Message>
                ))}
              </ConversationMessages>
              <ConversationScrollButton />
            </Conversation>
          )}
        </aside>
      </div>
    </section>
  );
}
