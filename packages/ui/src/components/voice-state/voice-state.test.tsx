import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../test/a11y";
import { installCanvasMock, type CanvasMock } from "../dither-canvas/canvas-mock";
import { VOICE_STATE_LABELS, VOICE_STATES, VoiceState } from "./voice-state";

/** Heights of the bars drawn since the last reset. */
function barHeights(mock: CanvasMock) {
  return mock.calls
    .filter((call) => call.method === "roundRect")
    .map((call) => call.args[3] as number);
}

describe("VoiceState", () => {
  let mock: CanvasMock;
  beforeEach(() => {
    mock = installCanvasMock({ width: 320, height: 130 });
    // The recording context answers every call with undefined; gradients need
    // something to add stops to.
    const gradient = { addColorStop() {} };
    Object.assign(mock.ctx, {
      createLinearGradient: () => gradient,
      createRadialGradient: () => gradient,
    });
  });
  afterEach(() => {
    mock.restore();
  });

  it("is one status region announcing the state's name", () => {
    render(<VoiceState state="thinking" />);
    expect(screen.getAllByRole("status")).toHaveLength(1);
    expect(screen.getByRole("status")).toHaveTextContent("Thinking");
  });

  it("shows a label of your own", () => {
    render(<VoiceState state="listening" label="Go ahead" />);
    expect(screen.getByRole("status")).toHaveTextContent("Go ahead");
  });

  it("still announces when the label is hidden", () => {
    const { container, rerender } = render(<VoiceState state="sending" label="" />);
    expect(container.querySelector('[data-slot="voice-state-label"]')).toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent("Sending");
    rerender(<VoiceState state="sending" label="" srLabel="Sending your message" />);
    expect(screen.getByRole("status")).toHaveTextContent("Sending your message");
  });

  it.each(VOICE_STATES)("draws %s behind a hidden stage", (state) => {
    const { container } = render(<VoiceState state={state} />);
    const root = screen.getByRole("status");
    expect(root).toHaveAttribute("data-state", state);
    expect(root).toHaveTextContent(VOICE_STATE_LABELS[state]);
    // An indicator: exempt from the reduced-motion freeze, slowed instead.
    expect(root).toHaveAttribute("data-motion", "indicator");
    expect(container.querySelector('[data-part="stage"]')).toHaveAttribute(
      "aria-hidden",
      "true",
    );

    mock.reset();
    expect(mock.flush(2)).toBe(2);
    // Something was painted, and the frame was copied to the bloom.
    expect(mock.count("fill") + mock.count("stroke")).toBeGreaterThan(0);
    expect(mock.count("drawImage")).toBe(2);
    // It asks for the next frame for as long as it is mounted.
    expect(mock.pending()).toBe(1);
  });

  it("moves harder for a louder level", () => {
    const tallest = (level: number) => {
      const { unmount } = render(<VoiceState state="listening" level={level} />);
      mock.flush(1);
      mock.reset();
      mock.flush(1);
      const height = Math.max(...barHeights(mock));
      unmount();
      return height;
    };
    expect(tallest(1)).toBeGreaterThan(tallest(0.1) * 3);
  });

  it("keeps a quiet line at level 0 rather than going blank", () => {
    render(<VoiceState state="listening" level={0} />);
    mock.flush(2);
    expect(barHeights(mock).length).toBeGreaterThan(0);
    expect(Math.min(...barHeights(mock))).toBeGreaterThan(0);
  });

  it("stops drawing when it unmounts", () => {
    const { unmount } = render(<VoiceState />);
    mock.flush(1);
    unmount();
    expect(mock.pending()).toBe(0);
  });

  it("renders both variants and every size", () => {
    const { rerender } = render(<VoiceState variant="plain" size="sm" />);
    const root = screen.getByRole("status");
    expect(root).toHaveAttribute("data-variant", "plain");
    expect(root).toHaveClass("[--u:3px]");
    rerender(<VoiceState variant="card" size="lg" />);
    expect(root).toHaveAttribute("data-variant", "card");
    expect(root).toHaveClass("[--u:5.5px]");
    rerender(<VoiceState />);
    expect(root).toHaveClass("[--u:4px]");
  });

  it("tints the card with the state's colour, keeping your own styles", () => {
    render(<VoiceState state="recording" style={{ opacity: 0.5 }} />);
    const root = screen.getByRole("status");
    expect(root.style.getPropertyValue("--voice-state-tint")).toBe("255 36 72");
    expect(root).toHaveStyle({ opacity: "0.5" });
  });

  it("lets a conflicting className win, and forwards ref and props", () => {
    const ref = createRef<HTMLDivElement>();
    render(<VoiceState ref={ref} className="w-full" data-testid="v" />);
    const root = screen.getByTestId("v");
    expect(ref.current).toBe(root);
    expect(root).toHaveClass("w-full");
    expect(root.className).not.toContain("w-[calc(var(--u)*72)]");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<VoiceState />);
    await expectNoA11yViolations(container);
  });
});
