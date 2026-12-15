import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../test/a11y";
import { VoiceAssistantBlock, type VoiceOption, type VoiceTurn } from "./voice-assistant";

const TURNS: VoiceTurn[] = [
  { id: "t1", from: "user", content: "What's on tomorrow?", at: "PT8S", label: "0:08" },
  {
    id: "t2",
    from: "assistant",
    content: "A design review at nine.",
    at: "PT14S",
    label: "0:14",
  },
];

const VOICES: VoiceOption[] = [
  { id: "aria", name: "Aria", description: "Warm" },
  { id: "sol", name: "Sol" },
];

const BASE = { state: "listening", turns: TURNS } as const;

/** The stage's status region: the one place state is announced. */
const stage = () => screen.getByRole("status");
const currentStep = () =>
  within(screen.getByRole("list", { name: "Turn progress" }))
    .getAllByRole("listitem")
    .find((item) => item.getAttribute("aria-current") === "step");

describe("VoiceAssistantBlock", () => {
  // jsdom has no 2D context. The stage draws nothing without one, which is all
  // these tests need of it: what it draws is voice-state's own business.
  beforeAll(() => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  });
  afterAll(() => {
    vi.restoreAllMocks();
  });

  it("names the screen after the assistant and the transcript as a landmark", () => {
    render(<VoiceAssistantBlock {...BASE} name="Aria" />);
    expect(screen.getByRole("region", { name: "Aria" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Aria" })).toBeInTheDocument();
    expect(screen.getByRole("complementary", { name: "Transcript" })).toBeInTheDocument();
  });

  it("announces the state from one status region", () => {
    const { rerender } = render(<VoiceAssistantBlock {...BASE} state="thinking" />);
    expect(screen.getAllByRole("status")).toHaveLength(1);
    expect(stage()).toHaveTextContent("Thinking");
    expect(stage()).toHaveAttribute("data-state", "thinking");
    rerender(<VoiceAssistantBlock {...BASE} state="speaking" />);
    expect(stage()).toHaveTextContent("Speaking");
  });

  it.each([
    ["connecting", "Connect"],
    ["listening", "Listen"],
    ["recording", "Listen"],
    ["noise-filter", "Listen"],
    ["transcribing", "Transcribe"],
    ["sending", "Think"],
    ["thinking", "Think"],
    ["speaking", "Speak"],
  ] as const)("marks %s as the %s step", (state, step) => {
    render(<VoiceAssistantBlock {...BASE} state={state} />);
    expect(currentStep()).toHaveTextContent(step);
    expect(
      within(screen.getByRole("list", { name: "Turn progress" })).getAllByRole("listitem"),
    ).toHaveLength(5);
  });

  it("shows the caption without making it a live region", () => {
    const { container } = render(
      <VoiceAssistantBlock {...BASE} state="speaking" caption="A design review at nine." />,
    );
    const caption = container.querySelector('[data-slot="voice-assistant-caption"]');
    expect(caption).toHaveTextContent("A design review at nine.");
    expect(caption).not.toHaveAttribute("aria-live");
    expect(caption).not.toHaveAttribute("role");
  });

  it("invites speech while listening with nothing said yet", () => {
    const { container, rerender } = render(<VoiceAssistantBlock {...BASE} />);
    const caption = () => container.querySelector('[data-slot="voice-assistant-caption"]');
    expect(caption()).toHaveTextContent("Go ahead, I'm listening.");
    rerender(<VoiceAssistantBlock {...BASE} state="thinking" />);
    expect(caption()).toBeEmptyDOMElement();
  });

  it("renders the transcript as a list of turns with real times", () => {
    render(
      <VoiceAssistantBlock
        {...BASE}
        turns={[...TURNS, { id: "t3", from: "user", content: "And remind me", partial: true }]}
      />,
    );
    const transcript = screen.getByRole("complementary", { name: "Transcript" });
    const turns = within(transcript).getAllByRole("listitem");
    expect(turns).toHaveLength(3);
    expect(turns[0]).toHaveTextContent("What's on tomorrow?");
    expect(within(transcript).getByText("0:08")).toHaveAttribute("datetime", "PT8S");
    // A turn still being transcribed trails off.
    expect(turns[2]).toHaveTextContent("And remind me…");
    expect(transcript.querySelector("[aria-live]")).toBeNull();
  });

  it("explains an empty transcript", () => {
    render(<VoiceAssistantBlock state="listening" turns={[]} />);
    expect(screen.getByText(/Nothing said yet/)).toBeInTheDocument();
  });

  it("offers things to try only before the first turn", async () => {
    const user = userEvent.setup();
    const onSend = vi.fn();
    const { rerender } = render(
      <VoiceAssistantBlock
        state="listening"
        turns={[]}
        suggestions={["Set a timer"]}
        onSend={onSend}
      />,
    );
    await user.click(
      within(screen.getByRole("list", { name: "Things to try" })).getByRole("button", {
        name: "Set a timer",
      }),
    );
    expect(onSend).toHaveBeenCalledWith("Set a timer");

    rerender(<VoiceAssistantBlock {...BASE} suggestions={["Set a timer"]} onSend={onSend} />);
    expect(screen.queryByRole("list", { name: "Things to try" })).not.toBeInTheDocument();
  });

  it("sends a suggestion to its own handler when there is one", async () => {
    const user = userEvent.setup();
    const onSend = vi.fn();
    const onSuggestion = vi.fn();
    render(
      <VoiceAssistantBlock
        state="listening"
        turns={[]}
        suggestions={["Set a timer"]}
        onSend={onSend}
        onSuggestion={onSuggestion}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Set a timer" }));
    expect(onSuggestion).toHaveBeenCalledWith("Set a timer");
    expect(onSend).not.toHaveBeenCalled();
  });

  it("mutes from a toggle that states whether it is pressed", async () => {
    const user = userEvent.setup();
    const onMutedChange = vi.fn();
    const { rerender } = render(
      <VoiceAssistantBlock {...BASE} onMutedChange={onMutedChange} />,
    );
    const mute = screen.getByRole("button", { name: "Mute microphone" });
    expect(mute).toHaveAttribute("aria-pressed", "false");
    await user.click(mute);
    expect(onMutedChange).toHaveBeenCalledWith(true);

    rerender(<VoiceAssistantBlock {...BASE} muted onMutedChange={onMutedChange} />);
    // The visible text stays inside the accessible name when pressed (WCAG 2.5.3).
    expect(screen.getByRole("button", { name: "Mute microphone" })).toHaveTextContent("Mute");
    expect(screen.queryByText("Muted")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Mute microphone" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    // The stage says why it has gone quiet, and stops inviting speech.
    expect(stage()).toHaveTextContent("Microphone muted");
    expect(stage()).toHaveAttribute("data-rest");
    expect(screen.queryByText("Go ahead, I'm listening.")).not.toBeInTheDocument();
  });

  it("keeps showing what the assistant is doing when muted mid-answer", () => {
    render(<VoiceAssistantBlock {...BASE} state="speaking" muted onMutedChange={vi.fn()} />);
    expect(stage()).toHaveTextContent("Speaking");
    expect(stage()).not.toHaveAttribute("data-rest");
  });

  it("offers to interrupt only while the assistant is speaking", async () => {
    const user = userEvent.setup();
    const onInterrupt = vi.fn();
    const { rerender } = render(<VoiceAssistantBlock {...BASE} onInterrupt={onInterrupt} />);
    expect(screen.queryByRole("button", { name: "Interrupt" })).not.toBeInTheDocument();
    rerender(<VoiceAssistantBlock {...BASE} state="speaking" onInterrupt={onInterrupt} />);
    await user.click(screen.getByRole("button", { name: "Interrupt" }));
    expect(onInterrupt).toHaveBeenCalledTimes(1);
  });

  it("opens a composer to type instead, sends a trimmed message and clears it", async () => {
    const user = userEvent.setup();
    const onSend = vi.fn();
    render(<VoiceAssistantBlock {...BASE} onSend={onSend} />);
    expect(screen.queryByRole("textbox", { name: "Message" })).not.toBeInTheDocument();

    const type = screen.getByRole("button", { name: "Type a message" });
    await user.click(type);
    expect(type).toHaveAttribute("aria-pressed", "true");
    const box = screen.getByRole("textbox", { name: "Message" });

    await user.click(screen.getByRole("button", { name: "Send message" }));
    expect(onSend).not.toHaveBeenCalled();

    await user.type(box, "  book a table  ");
    await user.click(screen.getByRole("button", { name: "Send message" }));
    expect(onSend).toHaveBeenCalledWith("book a table");
    expect(box).toHaveValue("");

    await user.click(type);
    expect(screen.queryByRole("textbox", { name: "Message" })).not.toBeInTheDocument();
  });

  it("ends the call", async () => {
    const user = userEvent.setup();
    const onEnd = vi.fn();
    render(<VoiceAssistantBlock {...BASE} onEnd={onEnd} />);
    await user.click(screen.getByRole("button", { name: "End" }));
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it("rests when no call is in progress and offers to start one", async () => {
    const user = userEvent.setup();
    const onStart = vi.fn();
    render(
      <VoiceAssistantBlock
        {...BASE}
        state="speaking"
        active={false}
        elapsed={44}
        onStart={onStart}
        onEnd={vi.fn()}
        onMutedChange={vi.fn()}
        onInterrupt={vi.fn()}
      />,
    );
    expect(stage()).toHaveTextContent("Ready when you are");
    expect(currentStep()).toBeUndefined();
    expect(screen.queryByText("0:44")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "End" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Interrupt" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Mute microphone" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Start conversation" }));
    expect(onStart).toHaveBeenCalledTimes(1);
  });

  it("says in words when the connection drops, on the badge and on the stage", () => {
    const { rerender } = render(<VoiceAssistantBlock {...BASE} state="speaking" />);
    expect(screen.getByText("Connected")).toBeInTheDocument();

    rerender(
      <VoiceAssistantBlock
        {...BASE}
        state="speaking"
        connection="reconnecting"
        onInterrupt={vi.fn()}
      />,
    );
    expect(stage()).toHaveTextContent("Reconnecting");
    expect(stage()).toHaveAttribute("data-state", "connecting");
    expect(currentStep()).toHaveTextContent("Connect");
    expect(screen.queryByRole("button", { name: "Interrupt" })).not.toBeInTheDocument();

    rerender(<VoiceAssistantBlock {...BASE} state="speaking" connection="offline" />);
    expect(stage()).toHaveTextContent("Offline");
    expect(currentStep()).toBeUndefined();
  });

  it("states the call time as a real duration", () => {
    render(<VoiceAssistantBlock {...BASE} elapsed={125} />);
    const time = screen.getByText("2:05");
    expect(time.tagName).toBe("TIME");
    expect(time).toHaveAttribute("datetime", "PT125S");
    expect(time.parentElement).toHaveTextContent("Call time 2:05");
  });

  it("names the voice picker and shows the chosen voice", () => {
    render(<VoiceAssistantBlock {...BASE} voices={VOICES} voice="aria" />);
    expect(screen.getByRole("combobox", { name: "Voice" })).toHaveTextContent("Aria");
  });

  it("labels the noise filter switch and reports a change", async () => {
    const user = userEvent.setup();
    const onNoiseFilterChange = vi.fn();
    render(<VoiceAssistantBlock {...BASE} onNoiseFilterChange={onNoiseFilterChange} />);
    const filter = screen.getByRole("switch", { name: "Filter background noise" });
    expect(filter).not.toBeChecked();
    await user.click(filter);
    expect(onNoiseFilterChange).toHaveBeenCalledWith(true);
  });

  it("offers only the controls something handles", () => {
    render(<VoiceAssistantBlock {...BASE} state="speaking" />);
    const controls = screen.getByRole("group", { name: "Call controls" });
    expect(within(controls).queryAllByRole("button")).toHaveLength(0);
    expect(screen.queryByRole("switch")).not.toBeInTheDocument();
    expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
  });

  it("renders header actions and merges className", () => {
    render(
      <VoiceAssistantBlock
        {...BASE}
        className="h-96"
        headerActions={<button type="button">Settings</button>}
      />,
    );
    expect(screen.getByRole("button", { name: "Settings" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Voice assistant" })).toHaveClass("h-96");
    expect(screen.getByRole("region", { name: "Voice assistant" })).not.toHaveClass("h-full");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <VoiceAssistantBlock
        {...BASE}
        state="speaking"
        elapsed={44}
        caption="A design review at nine."
        voices={VOICES}
        voice="aria"
        onEnd={vi.fn()}
        onMutedChange={vi.fn()}
        onInterrupt={vi.fn()}
        onNoiseFilterChange={vi.fn()}
        onSend={vi.fn()}
      />,
    );
    await expectNoA11yViolations(container);
  });

  it("has no accessibility violations before a call, with things to try", async () => {
    const { container } = render(
      <VoiceAssistantBlock
        state="listening"
        active={false}
        turns={[]}
        suggestions={["Set a timer"]}
        onStart={vi.fn()}
        onSend={vi.fn()}
      />,
    );
    await expectNoA11yViolations(container);
  });
});
