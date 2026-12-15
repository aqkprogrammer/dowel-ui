/*
 * The drawing kit behind voice-state: the board every scene is laid out on,
 * each state's colours, and the few shapes the scenes share: a soft light,
 * the glow on the floor, a spark, and the band of thin lines that makes a
 * ribbon. No React here.
 */

export const TAU = Math.PI * 2;
/** The board every scene is drawn on, in its own units. */
export const BOARD_W = 320;
export const BOARD_H = 130;

/**
 * Every state, in display order.
 *
 * In a Server Component, import it from `@/components/ui/voice-state-engine`
 * (or `@dowel-ui/react/voice-state`). The installed `voice-state.tsx` is
 * `"use client"`, so on the server what it re-exports is a client reference,
 * not the array, and `VOICE_STATES.map` throws at build time.
 */
export const VOICE_STATES = [
  "listening",
  "thinking",
  "speaking",
  "recording",
  "connecting",
  "transcribing",
  "noise-filter",
  "sending",
] as const;
export type VoiceStateKind = (typeof VOICE_STATES)[number];

/**
 * The label each state shows when none is given. In a Server Component,
 * import it from `@/components/ui/voice-state-engine`, as `VOICE_STATES`.
 */
export const VOICE_STATE_LABELS: Record<VoiceStateKind, string> = {
  listening: "Listening",
  thinking: "Thinking",
  speaking: "Speaking",
  recording: "Recording",
  connecting: "Connecting",
  transcribing: "Transcribing",
  "noise-filter": "Noise filter",
  sending: "Sending",
};

export type RGB = readonly [number, number, number];

/** A scene's three colours: its body, its highlight, and its far end or shadow. */
export interface Tone {
  a: RGB;
  b: RGB;
  c: RGB;
}

export const TONES: Record<VoiceStateKind, Tone> = {
  listening: { a: [255, 128, 24], b: [255, 208, 96], c: [236, 72, 12] },
  thinking: { a: [92, 104, 255], b: [164, 112, 255], c: [240, 124, 255] },
  speaking: { a: [44, 116, 255], b: [84, 208, 255], c: [176, 116, 255] },
  recording: { a: [255, 36, 72], b: [255, 108, 128], c: [150, 4, 34] },
  connecting: { a: [255, 72, 172], b: [214, 96, 255], c: [132, 92, 255] },
  transcribing: { a: [255, 148, 28], b: [255, 212, 92], c: [232, 96, 16] },
  "noise-filter": { a: [128, 96, 255], b: [188, 164, 255], c: [240, 232, 255] },
  sending: { a: [40, 128, 255], b: [120, 200, 255], c: [16, 72, 208] },
};
export const HOT: RGB = [255, 252, 246];
/* ---------------------------------------------------------------------------
 * Helpers
 * ------------------------------------------------------------------------- */

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
export const frac = (n: number) => n - Math.floor(n);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const rgba = (c: RGB, alpha = 1) =>
  `rgba(${String(Math.round(c[0]))},${String(Math.round(c[1]))},${String(Math.round(c[2]))},${String(alpha)})`;
export const mix = (x: RGB, y: RGB, k: number): RGB => [
  lerp(x[0], y[0], k),
  lerp(x[1], y[1], k),
  lerp(x[2], y[2], k),
];
/** A fixed pseudo-random number in 0–1 for an index: the same every frame. */
export const hash = (n: number) => frac(Math.sin(n * 127.1 + 311.7) * 43758.5453);
/** A smooth, never-repeating-looking drift in −1…1. */
export const wander = (x: number) =>
  (Math.sin(x) + Math.sin(x * 2.17 + 1.3) * 0.5 + Math.sin(x * 4.31 + 4.1) * 0.25) / 1.75;
export const bell = (distance: number, width: number) =>
  Math.exp(-(distance * distance) / (2 * width * width));

/** What a painter is given: where the board sits, the clock, and the colours. */
export interface Scene {
  ctx: CanvasRenderingContext2D;
  /** The board's centre in canvas pixels, and the size of one board unit. */
  cx: number;
  cy: number;
  s: number;
  /** Seconds. */
  t: number;
  /** How hard the scene moves, 0–1. */
  level: number;
  tone: Tone;
}

/** A soft round light. */
export function halo(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: RGB,
  alpha: number,
) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, rgba(color, alpha));
  gradient.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, TAU);
  ctx.fill();
}

/** The glow the artwork throws on the floor beneath it. */
export function floorGlow({ ctx, cx, cy, s }: Scene, width: number, color: RGB, alpha = 0.3) {
  ctx.save();
  ctx.translate(cx, cy + 56 * s);
  ctx.scale(1, 0.075);
  halo(ctx, 0, 0, width * s, color, alpha);
  ctx.restore();
}

/** A horizontal sweep through a scene's three colours. */
export function sweep(
  ctx: CanvasRenderingContext2D,
  x0: number,
  x1: number,
  stops: [number, RGB][],
) {
  const gradient = ctx.createLinearGradient(x0, 0, x1, 0);
  for (const [at, color] of stops) gradient.addColorStop(at, rgba(color));
  return gradient;
}

/*
 * A band: a centre line with a half-width vector at each step. Drawn as a
 * family of thin lines running its length, each a fixed fraction of the way
 * across, so where the band twists the lines cross and where it folds over
 * itself they pile up. Scratch arrays, refilled by each painter.
 */
export const STEPS = 168;
export const PX = new Float32Array(STEPS + 1);
export const PY = new Float32Array(STEPS + 1);
export const WX = new Float32Array(STEPS + 1);
export const WY = new Float32Array(STEPS + 1);

export function strokeBand(
  ctx: CanvasRenderingContext2D,
  steps: number,
  lines: number,
  s: number,
  stroke: CanvasGradient | string,
  strength = 1,
) {
  ctx.strokeStyle = stroke;
  ctx.lineJoin = "round";
  for (let line = 0; line < lines; line += 1) {
    const across = lines === 1 ? 0 : (line / (lines - 1)) * 2 - 1;
    ctx.beginPath();
    for (let i = 0; i <= steps; i += 1) {
      const x = (PX[i] ?? 0) + (WX[i] ?? 0) * across;
      const y = (PY[i] ?? 0) + (WY[i] ?? 0) * across;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    const edge = line === 0 || line === lines - 1;
    // A wide faint pass gives the band a body; the thin one draws the thread.
    ctx.globalAlpha = 0.05 * strength;
    ctx.lineWidth = 3.4 * s;
    ctx.stroke();
    ctx.globalAlpha = (edge ? 0.95 : 0.4) * strength;
    ctx.lineWidth = (edge ? 1.15 : 0.6) * s;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

/** A spark: a white-hot point, its coloured glow, and a four-point flare. */
export function spark(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  color: RGB,
) {
  halo(ctx, x, y, 17 * s, color, 0.55);
  halo(ctx, x, y, 6.5 * s, HOT, 0.95);
  ctx.strokeStyle = rgba(HOT, 0.7);
  ctx.lineWidth = 0.7 * s;
  ctx.beginPath();
  ctx.moveTo(x - 9 * s, y + 3 * s);
  ctx.lineTo(x + 9 * s, y - 3 * s);
  ctx.moveTo(x - 2 * s, y - 6 * s);
  ctx.lineTo(x + 2 * s, y + 6 * s);
  ctx.stroke();
}
