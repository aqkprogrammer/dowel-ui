"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { useRef, type ComponentPropsWithRef, type CSSProperties } from "react";

import { useDitherCanvas, type DitherDraw } from "@/components/dither-canvas";
import { cn } from "@/lib/utils";

import {
  BOARD_H,
  BOARD_W,
  clamp01,
  TONES,
  VOICE_STATE_LABELS,
  type VoiceStateKind,
} from "./voice-state-engine";
import { PAINTERS } from "./voice-state-scenes";

// Installed, this file is what `@/components/ui/voice-state` resolves to, so it
// exports everything the folder's index does: see scripts/audit/installed-imports.ts.
// These re-exports serve client components only. This file is "use client", so a
// Server Component that imports VOICE_STATES or VOICE_STATE_LABELS from here gets
// client references, not values: it should import them from ./voice-state-engine.
export { VOICE_STATE_LABELS, VOICE_STATES, type VoiceStateKind } from "./voice-state-engine";

/*
 * What a voice assistant is doing right now, as a small glowing scene on a
 * dark glass card. Eight states, each its own artwork:
 *
 * - listening     a row of amber bars swelling where the voice is.
 * - thinking      a twisted violet ribbon, closed into a loop that keeps
 *                 reshaping.
 * - speaking      two woven blue ribbons rolling along a line, tapering to a
 *                 point at both ends.
 * - recording     a glossy red button inside a ring of spectrum ticks, with a
 *                 short waveform on either side.
 * - connecting    a pink-to-purple figure of eight, two sparks running it.
 * - transcribing  a dot-matrix waveform feeding a bright cursor line, and the
 *                 lines of text it writes.
 * - noise-filter  loose specks drawn into a cone of rings and leaving as one
 *                 clean wave.
 * - sending       a paper plane riding its own speed lines.
 *
 * One canvas draws them. Every scene is laid out on a 320 × 130 board that is
 * scaled to the stage, so the artwork keeps its proportions at any size. Thin
 * lines are added to one another ("lighter"), which is what makes a ribbon's
 * folds burn brighter where they cross, and a second, blurred canvas behind
 * the first repaints the same frame as the bloom.
 *
 * The frame loop is the dither engine's (useDitherCanvas): sized to its box,
 * device pixel ratio capped, paused off screen and in hidden tabs. It reports
 * ongoing state, so under reduced motion it runs at half speed rather than
 * freezing: a frozen "listening" would say the assistant had stopped.
 *
 * `level` (0–1) drives how hard the listening, speaking and recording scenes
 * move, from a microphone or a speech SDK. Without it they move on their own.
 *
 * The card is dark in both themes, like a device screen: the artwork is light
 * on black and has no light-theme form. Each state's three colours are fixed
 * artwork colours; the card's own are custom properties (`--voice-state-*`).
 */

const P = "dowel-voice-state";
/** Where the clock starts, so a single still frame shows every scene mid-flow. */
const START = 2.4;

const STYLES = `
.${P}{direction:ltr;--voice-state-surface:#0d0d10;--voice-state-surface-raised:#1d1d22;--voice-state-edge:#ffffff1f;--voice-state-text:#f5f5f6}
.${P}[data-variant=card]{position:relative;isolation:isolate;overflow:hidden;
background:linear-gradient(158deg,var(--voice-state-surface-raised),var(--voice-state-surface) 58%);
box-shadow:inset 0 0 0 1px var(--voice-state-edge),inset 0 1px 0 0 #ffffff26,0 calc(var(--u) * 5) calc(var(--u) * 10) calc(var(--u) * -5) #000000b3}
.${P}[data-variant=card]::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;
background:radial-gradient(70% 60% at 50% 38%,rgb(var(--voice-state-tint) / .13),transparent 72%),
radial-gradient(34% 1.5px at 72% 0,rgb(var(--voice-state-tint) / .95),transparent),
radial-gradient(26% 1.5px at 30% 100%,rgb(var(--voice-state-tint) / .55),transparent)}
`;

/* ---------------------------------------------------------------------------
 * Component
 * ------------------------------------------------------------------------- */

const voiceStateVariants = cva("inline-flex shrink-0 flex-col select-none", {
  variants: {
    /** On its dark glass card, or the artwork alone for a surface of your own. */
    variant: {
      card: cn(
        "w-[calc(var(--u)*72)] rounded-[calc(var(--u)*5)]",
        "px-[calc(var(--u)*2)] pt-[calc(var(--u)*2.5)] pb-[calc(var(--u)*4.5)]",
      ),
      plain: "w-[calc(var(--u)*68)]",
    },
    size: {
      sm: "[--u:3px]",
      md: "[--u:4px]",
      lg: "[--u:5.5px]",
    },
  },
  defaultVariants: { variant: "card", size: "md" },
});

export interface VoiceStateProps
  extends
    Omit<ComponentPropsWithRef<"div">, "children">,
    VariantProps<typeof voiceStateVariants> {
  /** What the assistant is doing. Default "listening". */
  state?: VoiceStateKind;
  /** Visible text under the artwork, and what is announced. Defaults to the state's name; pass "" to hide it. */
  label?: string;
  /** Announced when there is no visible label. Defaults to the state's name. */
  srLabel?: string;
  /** How loud the input or output is, 0–1. Drives the listening, speaking and recording scenes; without it they move on their own. */
  level?: number;
}

/** A voice assistant's current state — listening, thinking, speaking and five more — as an animated scene on a glass card. */
export function VoiceState({
  className,
  style,
  variant,
  size,
  state = "listening",
  label,
  srLabel,
  level,
  ...props
}: VoiceStateProps) {
  const look = variant ?? "card";
  const glowRef = useRef<HTMLCanvasElement | null>(null);
  const clock = useRef(START);
  const shown = useRef(level === undefined ? 1 : clamp01(level));
  const tone = TONES[state];
  const text = label ?? VOICE_STATE_LABELS[state];

  const draw: DitherDraw = (ctx, frame) => {
    const { width, height } = frame;
    clock.current += frame.delta * (frame.reducedMotion ? 0.5 : 1);
    // A quiet room still shows a line, so the scene never looks switched off.
    const target = level === undefined ? 1 : 0.1 + 0.9 * clamp01(level);
    shown.current += (target - shown.current) * Math.min(1, frame.delta * 12);

    ctx.save();
    PAINTERS[state]({
      ctx,
      cx: width / 2,
      cy: height / 2 - 3 * Math.min(width / BOARD_W, height / BOARD_H),
      s: Math.min(width / BOARD_W, height / BOARD_H),
      t: clock.current,
      level: shown.current,
      tone,
    });
    ctx.restore();

    // The bloom: the same frame at half size, blurred by CSS behind the first.
    const glow = glowRef.current;
    const bloom = glow?.getContext("2d");
    if (glow && bloom) {
      const glowWidth = Math.max(1, Math.round(width / 2));
      const glowHeight = Math.max(1, Math.round(height / 2));
      if (glow.width !== glowWidth) glow.width = glowWidth;
      if (glow.height !== glowHeight) glow.height = glowHeight;
      bloom.clearRect(0, 0, glowWidth, glowHeight);
      bloom.drawImage(ctx.canvas, 0, 0, glowWidth, glowHeight);
    }
    return true;
  };

  const { canvasRef } = useDitherCanvas(draw, { animate: false });

  return (
    <>
      <style href={P} precedence="dowel">
        {STYLES}
      </style>
      <div
        role="status"
        data-slot="voice-state"
        data-state={state}
        data-variant={look}
        data-motion="indicator"
        className={cn(P, voiceStateVariants({ variant: look, size }), className)}
        style={
          {
            "--voice-state-tint": tone.a.join(" "),
            ...style,
          } as CSSProperties
        }
        {...props}
      >
        <span
          data-part="stage"
          aria-hidden="true"
          className="relative block aspect-[32/13] w-full"
        >
          <canvas
            ref={glowRef}
            data-part="glow"
            className="absolute inset-0 block size-full opacity-90 blur-[calc(var(--u)*2.4)] saturate-150"
          />
          <canvas
            ref={canvasRef}
            data-part="art"
            className="absolute inset-0 block size-full"
          />
        </span>
        {text ? (
          <span
            data-slot="voice-state-label"
            className={cn(
              "mt-[calc(var(--u)*1.25)] text-center text-[calc(var(--u)*4.4)] leading-tight font-medium tracking-[-0.01em]",
              look === "card" ? "text-[var(--voice-state-text)]" : "text-foreground",
            )}
          >
            {text}
          </span>
        ) : (
          <span className="sr-only">{srLabel ?? VOICE_STATE_LABELS[state]}</span>
        )}
      </div>
    </>
  );
}

export { voiceStateVariants };
