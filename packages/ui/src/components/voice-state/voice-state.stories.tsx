import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";

import { VOICE_STATES, VoiceState } from "./voice-state";

const meta = {
  title: "AI/Voice State",
  component: VoiceState,
  args: { state: "listening", variant: "card", size: "md" },
  argTypes: {
    state: { control: "select", options: [...VOICE_STATES] },
    variant: { control: "inline-radio", options: ["card", "plain"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    level: { control: { type: "range", min: 0, max: 1, step: 0.05 } },
  },
  parameters: { layout: "centered" },
} satisfies Meta<typeof VoiceState>;

export default meta;
type Story = StoryObj<typeof meta>;

/** One state on its card. */
export const Default: Story = {};

/** All eight states, the way the reference shows them. */
export const Demo: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid gap-4 rounded-3xl bg-[#050507] p-8 sm:grid-cols-[auto_auto]">
      {VOICE_STATES.map((state) => (
        <VoiceState key={state} state={state} />
      ))}
    </div>
  ),
};

/** The three sizes. */
export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col items-center gap-5">
      <VoiceState size="sm" state="speaking" />
      <VoiceState size="md" state="speaking" />
      <VoiceState size="lg" state="speaking" />
    </div>
  ),
};

/** The artwork alone, for a dark surface of your own. */
export const Plain: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="dark grid gap-8 rounded-3xl bg-[#050507] p-10 sm:grid-cols-[auto_auto]">
      <VoiceState variant="plain" state="thinking" />
      <VoiceState
        variant="plain"
        state="connecting"
        label=""
        srLabel="Connecting to the call"
      />
    </div>
  ),
};

/** Driven by a level, as a microphone or speech SDK would supply it. */
export const WithLevel: Story = {
  parameters: { controls: { disable: true } },
  render: function WithLevelStory() {
    const [level, setLevel] = useState(0.6);
    return (
      <div className="flex flex-col items-center gap-5">
        <div className="flex flex-wrap justify-center gap-4">
          <VoiceState size="sm" state="listening" level={level} />
          <VoiceState size="sm" state="speaking" level={level} />
          <VoiceState size="sm" state="recording" level={level} />
        </div>
        <label className="flex items-center gap-3 text-sm text-muted-foreground">
          Level
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={level}
            onChange={(event) => {
              setLevel(Number(event.target.value));
            }}
          />
        </label>
      </div>
    );
  },
};

const TURN = ["connecting", "listening", "transcribing", "thinking", "speaking"] as const;

/** One card stepping through a conversation turn. Each change is announced once. */
export const Conversation: Story = {
  parameters: { controls: { disable: true } },
  render: function ConversationStory() {
    const [step, setStep] = useState(0);
    useEffect(() => {
      const timer = window.setInterval(() => {
        setStep((current) => (current + 1) % TURN.length);
      }, 2600);
      return () => {
        window.clearInterval(timer);
      };
    }, []);
    return <VoiceState size="lg" state={TURN[step] ?? "listening"} />;
  },
};
