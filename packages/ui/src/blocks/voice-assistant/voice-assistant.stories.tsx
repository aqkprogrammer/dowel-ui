import type { Decorator, Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useRef, useState } from "react";

import type { VoiceStateKind } from "@/components/voice-state";

import { VoiceAssistantBlock, type VoiceOption, type VoiceTurn } from "./voice-assistant";

/** Named so its type is nameable in declaration output (TS2883). */
const withFrame: Decorator = (Story) => (
  <div className="h-[44rem] w-[76rem] max-w-full overflow-hidden rounded-xl border border-border bg-background">
    <Story />
  </div>
);

const VOICES: VoiceOption[] = [
  { id: "aria", name: "Aria", description: "Warm" },
  { id: "sol", name: "Sol", description: "Bright" },
  { id: "juno", name: "Juno", description: "Calm" },
];

const TURNS: VoiceTurn[] = [
  {
    id: "t1",
    from: "user",
    content: "What's on my calendar tomorrow morning?",
    at: "PT8S",
    label: "0:08",
  },
  {
    id: "t2",
    from: "assistant",
    content:
      "You have a design review at nine, then a one-to-one with Priya at ten thirty. Nothing after that until two.",
    at: "PT14S",
    label: "0:14",
  },
  {
    id: "t3",
    from: "user",
    content: "Move the one-to-one to the afternoon and tell her why.",
    at: "PT31S",
    label: "0:31",
  },
  {
    id: "t4",
    from: "assistant",
    content:
      "Done. It's now at three, and I've sent Priya a note saying the review is likely to run over.",
    at: "PT38S",
    label: "0:38",
  },
];

const SUGGESTIONS = [
  "What's on my calendar tomorrow?",
  "Summarise my unread email",
  "Set a timer for ten minutes",
];

const noop = () => {};

const meta = {
  title: "Blocks/Voice assistant",
  component: VoiceAssistantBlock,
  decorators: [withFrame],
  parameters: { layout: "centered" },
  args: {
    name: "Aria",
    state: "speaking",
    elapsed: 44,
    turns: TURNS,
    caption: "Done. It's now at three, and I've sent Priya a note.",
    voices: VOICES,
    voice: "aria",
    noiseFilter: true,
    onEnd: noop,
    onMutedChange: noop,
    onInterrupt: noop,
    onNoiseFilterChange: noop,
    onVoiceChange: noop,
    onSend: noop,
  },
  argTypes: {
    state: {
      control: "select",
      options: [
        "listening",
        "thinking",
        "speaking",
        "recording",
        "connecting",
        "transcribing",
        "noise-filter",
        "sending",
      ],
    },
    connection: { control: "inline-radio", options: ["connected", "reconnecting", "offline"] },
  },
} satisfies Meta<typeof VoiceAssistantBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Mid-call, the assistant answering. */
export const Default: Story = {};

/** The user's turn: the stage listens and the last words are still being transcribed. */
export const Listening: Story = {
  args: {
    state: "listening",
    elapsed: 52,
    caption: "And remind me to bring the",
    turns: [
      ...TURNS,
      { id: "t5", from: "user", content: "And remind me to bring the", partial: true },
    ],
  },
};

/** Between the question and the answer. */
export const Thinking: Story = {
  args: { state: "thinking", elapsed: 33, caption: undefined, turns: TURNS.slice(0, 3) },
};

/** Just connected: nothing said yet, and a few things to try. */
export const Empty: Story = {
  args: {
    state: "listening",
    elapsed: 2,
    caption: undefined,
    turns: [],
    suggestions: SUGGESTIONS,
  },
};

/** Muted: the stage rests and says why. */
export const Muted: Story = {
  args: { state: "listening", muted: true, caption: undefined },
};

/** The line dropped. The badge and the stage both say so. */
export const Reconnecting: Story = {
  args: { state: "listening", connection: "reconnecting", caption: undefined },
};

/** No call in progress. */
export const Ended: Story = {
  args: { active: false, onStart: noop, caption: undefined, elapsed: undefined },
};

interface Beat {
  state: VoiceStateKind;
  /** How long it lasts, in milliseconds. */
  for: number;
  caption?: string;
  /** Added to the transcript when the beat ends. */
  turn?: Pick<VoiceTurn, "from" | "content">;
}

const SCRIPT: Beat[] = [
  { state: "connecting", for: 1800 },
  { state: "listening", for: 2600, caption: "What's the weather like in Lisbon this weekend?" },
  {
    state: "transcribing",
    for: 1400,
    caption: "What's the weather like in Lisbon this weekend?",
    turn: { from: "user", content: "What's the weather like in Lisbon this weekend?" },
  },
  { state: "thinking", for: 1800 },
  {
    state: "speaking",
    for: 4200,
    caption:
      "Sunny on Saturday, around twenty-four degrees. Sunday brings light rain after lunch.",
    turn: {
      from: "assistant",
      content:
        "Sunny on Saturday, around twenty-four degrees. Sunday brings light rain after lunch.",
    },
  },
  { state: "listening", for: 2400, caption: "Thanks. Book me a table for Saturday evening." },
  {
    state: "transcribing",
    for: 1400,
    caption: "Thanks. Book me a table for Saturday evening.",
    turn: { from: "user", content: "Thanks. Book me a table for Saturday evening." },
  },
  { state: "sending", for: 1500 },
  {
    state: "speaking",
    for: 3600,
    caption: "Booked: a table for two at eight, on the terrace.",
    turn: { from: "assistant", content: "Booked: a table for two at eight, on the terrace." },
  },
];

/** A whole call, played from a script: start it, mute it, type into it, end it. */
export const Interactive: Story = {
  render: function InteractiveStory(args) {
    const [active, setActive] = useState(true);
    const [beat, setBeat] = useState(0);
    const [turns, setTurns] = useState<VoiceTurn[]>([]);
    const [muted, setMuted] = useState(false);
    const [noiseFilter, setNoiseFilter] = useState(true);
    const [voice, setVoice] = useState("aria");
    const [elapsed, setElapsed] = useState(0);
    const nextId = useRef(0);

    const current = SCRIPT[beat % SCRIPT.length] ?? SCRIPT[0];

    function add(turn: Pick<VoiceTurn, "from" | "content">, at: number) {
      nextId.current += 1;
      const id = `turn-${String(nextId.current)}`;
      const label = `${String(Math.floor(at / 60))}:${String(at % 60).padStart(2, "0")}`;
      setTurns((all) => [...all, { ...turn, id, at: `PT${String(at)}S`, label }]);
    }

    useEffect(() => {
      if (!active || !current) return;
      const timer = window.setTimeout(() => {
        if (current.turn) add(current.turn, elapsed);
        // After the last beat, go back to listening rather than reconnecting.
        setBeat((index) => (index + 1 >= SCRIPT.length ? 1 : index + 1));
      }, current.for);
      return () => {
        window.clearTimeout(timer);
      };
      // The beat is the clock here: `elapsed` only stamps the turn.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [active, beat]);

    useEffect(() => {
      if (!active) return;
      const timer = window.setInterval(() => {
        setElapsed((seconds) => seconds + 1);
      }, 1000);
      return () => {
        window.clearInterval(timer);
      };
    }, [active]);

    return (
      <VoiceAssistantBlock
        {...args}
        active={active}
        state={current?.state ?? "listening"}
        caption={active ? current?.caption : undefined}
        elapsed={elapsed}
        turns={turns}
        suggestions={SUGGESTIONS}
        muted={muted}
        onMutedChange={setMuted}
        noiseFilter={noiseFilter}
        onNoiseFilterChange={setNoiseFilter}
        voice={voice}
        onVoiceChange={setVoice}
        onInterrupt={() => {
          setBeat(1);
        }}
        onSend={(message) => {
          add({ from: "user", content: message }, elapsed);
          setBeat(3);
        }}
        onEnd={() => {
          setActive(false);
        }}
        onStart={() => {
          setTurns([]);
          setElapsed(0);
          setBeat(0);
          setActive(true);
        }}
      />
    );
  },
};
