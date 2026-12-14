import {
  bell,
  clamp01,
  floorGlow,
  frac,
  halo,
  hash,
  HOT,
  lerp,
  mix,
  PX,
  PY,
  rgba,
  spark,
  STEPS,
  strokeBand,
  sweep,
  TAU,
  wander,
  WX,
  WY,
  type RGB,
  type Scene,
  type VoiceStateKind,
} from "./voice-state-engine";

/* ---------------------------------------------------------------------------
 * The eight scenes
 * ------------------------------------------------------------------------- */

const BARS = 45;

function paintListening(scene: Scene) {
  const { ctx, cx, cy, s, t, level, tone } = scene;
  const pitch = 5.3 * s;
  const width = 2.9 * s;
  const peak = 45 * s;
  const x0 = cx - ((BARS - 1) * pitch) / 2;
  // Two humps that wander along the row and trade loudness.
  const firstAt = 0.43 + 0.14 * Math.sin(t * 0.8);
  const secondAt = 0.7 + 0.1 * Math.sin(t * 1.15 + 1.4);
  const first = 0.84 + 0.16 * Math.sin(t * 2.1);
  const second = 0.46 + 0.3 * Math.sin(t * 1.6 + 2.2);

  floorGlow(scene, 96, tone.a, 0.26);
  ctx.globalCompositeOperation = "lighter";
  halo(ctx, cx + (firstAt - 0.5) * BARS * pitch, cy, 62 * s, tone.a, 0.2 * level);

  const gradient = ctx.createLinearGradient(0, cy - peak, 0, cy + peak);
  gradient.addColorStop(0, rgba(tone.c));
  gradient.addColorStop(0.28, rgba(tone.a));
  gradient.addColorStop(0.5, rgba(tone.b));
  gradient.addColorStop(0.72, rgba(tone.a));
  gradient.addColorStop(1, rgba(tone.c));
  ctx.fillStyle = gradient;

  for (let i = 0; i < BARS; i += 1) {
    const u = i / (BARS - 1);
    const voice = first * bell(u - firstAt, 0.105) + second * bell(u - secondAt, 0.05);
    const flutter = 0.8 + 0.2 * Math.sin(t * 8.5 + i * 1.9);
    const height = Math.max(width, voice * flutter * level * peak * 2);
    // The far ends thin out to dim dots.
    ctx.globalAlpha = 0.35 + 0.65 * clamp01(Math.min(u, 1 - u) * 6 + voice);
    ctx.beginPath();
    ctx.roundRect(x0 + i * pitch - width / 2, cy - height / 2, width, height, width / 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function paintThinking(scene: Scene) {
  const { ctx, cx, cy, s, t, tone } = scene;
  const radius = 45 * s;
  const half = 13.5 * s;
  // A loop in space, squashed and tilted towards the viewer, its radius and
  // height both rippling. The band turns one and a half times on the way
  // round, so it shows its face, its edge and its back in turn.
  for (let i = 0; i <= STEPS; i += 1) {
    const theta = (i / STEPS) * TAU;
    const cos = Math.cos(theta);
    const sin = Math.sin(theta);
    const reach =
      radius *
      (1 + 0.17 * Math.sin(2 * theta + t * 0.7) + 0.13 * Math.sin(3 * theta - t * 0.55 + 1));
    const lift = radius * 0.36 * Math.sin(2 * theta + t * 0.6 + 0.8);
    const twist = 1.5 * theta + t * 0.85;
    PX[i] = cx + reach * cos * 1.36;
    PY[i] = cy + reach * sin * 0.8 - lift * 0.45;
    WX[i] = half * Math.cos(twist) * cos * 1.2;
    WY[i] = half * (Math.cos(twist) * sin * 0.8 - Math.sin(twist) * 0.62);
  }

  floorGlow(scene, 84, tone.b, 0.3);
  ctx.globalCompositeOperation = "lighter";
  halo(ctx, cx, cy, 74 * s, tone.a, 0.16);
  strokeBand(
    ctx,
    STEPS,
    20,
    s,
    sweep(ctx, cx - 78 * s, cx + 78 * s, [
      [0, tone.a],
      [0.5, tone.b],
      [1, tone.c],
    ]),
  );
  // A light that travels the loop.
  const at = Math.floor(frac(t * 0.14) * STEPS);
  halo(ctx, PX[at] ?? cx, PY[at] ?? cy, 19 * s, tone.c, 0.5);
}

function paintSpeaking(scene: Scene) {
  const { ctx, cx, cy, s, t, level, tone } = scene;
  const width = 250 * s;
  const x0 = cx - width / 2;
  const swell = 50 * s * level * (0.82 + 0.18 * Math.sin(t * 1.3));
  const steps = 120;
  const drift = 0.6 * Math.sin(t * 0.6);
  const stroke = sweep(ctx, x0, x0 + width, [
    [0, tone.a],
    [0.42, tone.b],
    [0.72, tone.a],
    [1, tone.c],
  ]);

  floorGlow(scene, 104, tone.a, 0.3);
  ctx.globalCompositeOperation = "lighter";

  // Each ribbon is the surface between two waves a little out of step.
  const ribbon = (
    turns: number,
    speed: number,
    phase: number,
    gap: number,
    gain: number,
    lines: number,
  ) => {
    for (let i = 0; i <= steps; i += 1) {
      const u = i / steps;
      const envelope = Math.sin(Math.PI * u) ** 1.5 * swell * gain;
      const upper = Math.sin(TAU * turns * u - t * speed + phase);
      const lower = Math.sin(TAU * turns * u - t * speed + phase + gap) * 0.86;
      PX[i] = x0 + u * width;
      PY[i] = cy + (envelope * (upper + lower)) / 2;
      WX[i] = 0;
      WY[i] = (envelope * (upper - lower)) / 2;
    }
    strokeBand(ctx, steps, lines, s, stroke);
  };
  ribbon(1.45, 1.9, 0, 1.5 + drift, 1, 15);
  ribbon(2.3, -1.3, 0.6, 1.9 - drift, 0.72, 12);

  // The tips run on as a hairline.
  ctx.strokeStyle = stroke;
  ctx.globalAlpha = 0.9;
  ctx.lineWidth = 0.9 * s;
  ctx.beginPath();
  ctx.moveTo(x0 - 4 * s, cy);
  ctx.lineTo(x0 + 22 * s, cy);
  ctx.moveTo(x0 + width - 22 * s, cy);
  ctx.lineTo(x0 + width + 4 * s, cy);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

function paintRecording(scene: Scene) {
  const { ctx, cx, cy, s, t, level, tone } = scene;
  const beat = 0.5 + 0.5 * Math.sin(t * 3.2);
  const radius = 25.5 * s * (1 + 0.035 * beat);

  floorGlow(scene, 92, tone.a, 0.34);
  ctx.globalCompositeOperation = "lighter";
  halo(ctx, cx, cy, 74 * s, tone.a, 0.22 + 0.1 * beat);

  // A short waveform on either side, thinning out to dots.
  ctx.fillStyle = rgba(tone.b);
  const bar = 2 * s;
  for (const side of [-1, 1]) {
    for (let k = 0; k < 14; k += 1) {
      const fall = (1 - k / 14) ** 1.3;
      const loud = 0.25 + 0.75 * Math.abs(wander(t * 3.1 + k * 0.9 + side * 2));
      const height = Math.max(bar, loud * fall * level * 19 * s);
      ctx.globalAlpha = 0.9 * (1 - k / 16);
      ctx.beginPath();
      ctx.roundRect(
        cx + side * (63 * s + k * 4.6 * s) - bar / 2,
        cy - height / 2,
        bar,
        height,
        bar / 2,
      );
      ctx.fill();
    }
  }

  // Spectrum ticks standing on a ring.
  ctx.strokeStyle = rgba(tone.b);
  ctx.lineCap = "round";
  ctx.lineWidth = 1.05 * s;
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  const ticks = 68;
  for (let i = 0; i < ticks; i += 1) {
    const angle = (i / ticks) * TAU;
    const loud =
      Math.abs(wander(i * 0.55 + t * 2.4)) ** 1.5 * (0.6 + 0.4 * Math.sin(angle * 2 + t));
    const from = 40.5 * s;
    const to = from + (2 + loud * level * 11) * s;
    ctx.moveTo(cx + Math.cos(angle) * from, cy + Math.sin(angle) * from);
    ctx.lineTo(cx + Math.cos(angle) * to, cy + Math.sin(angle) * to);
  }
  ctx.stroke();

  ctx.globalAlpha = 0.9;
  ctx.lineWidth = 1.2 * s;
  ctx.beginPath();
  ctx.arc(cx, cy, 32.5 * s, 0, TAU);
  ctx.stroke();
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 0.6 * s;
  ctx.beginPath();
  ctx.arc(cx, cy, 36.5 * s, 0, TAU);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // The button: a lit sphere, drawn solid so it sits in front of its glow.
  ctx.globalCompositeOperation = "source-over";
  const body = ctx.createRadialGradient(
    cx - radius * 0.3,
    cy - radius * 0.36,
    radius * 0.05,
    cx,
    cy,
    radius,
  );
  body.addColorStop(0, rgba(mix(tone.b, HOT, 0.55)));
  body.addColorStop(0.42, rgba(tone.a));
  body.addColorStop(1, rgba(tone.c));
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, TAU);
  ctx.fill();
  // Its highlight.
  ctx.save();
  ctx.translate(cx - radius * 0.3, cy - radius * 0.46);
  ctx.rotate(-0.5);
  ctx.scale(1, 0.56);
  halo(ctx, 0, 0, radius * 0.52, HOT, 0.6);
  ctx.restore();
}

function paintConnecting(scene: Scene) {
  const { ctx, cx, cy, s, t, tone } = scene;
  const reach = 73 * s;
  const half = 12.5 * s;
  // A lemniscate, lifted off the page where it crosses itself, carrying a band
  // that turns once on the way round.
  for (let i = 0; i <= STEPS; i += 1) {
    const theta = (i / STEPS) * TAU;
    const cos = Math.cos(theta);
    const sin = Math.sin(theta);
    const bottom = 1 + sin * sin;
    PX[i] = cx + (reach * cos) / bottom;
    PY[i] = cy + (reach * 1.42 * sin * cos) / bottom - sin * 4 * s;
  }
  for (let i = 0; i <= STEPS; i += 1) {
    const before = i === 0 ? STEPS - 1 : i - 1;
    const after = i === STEPS ? 1 : i + 1;
    const dx = (PX[after] ?? 0) - (PX[before] ?? 0);
    const dy = (PY[after] ?? 0) - (PY[before] ?? 0);
    const length = Math.hypot(dx, dy) || 1;
    const twist = (i / STEPS) * TAU + t * 0.75;
    WX[i] = half * Math.cos(twist) * (-dy / length);
    WY[i] = half * (Math.cos(twist) * (dx / length) - Math.sin(twist) * 0.6);
  }

  floorGlow(scene, 96, tone.a, 0.3);
  ctx.globalCompositeOperation = "lighter";
  halo(ctx, cx - 40 * s, cy, 60 * s, tone.a, 0.15);
  halo(ctx, cx + 40 * s, cy, 60 * s, tone.c, 0.15);
  strokeBand(
    ctx,
    STEPS,
    20,
    s,
    sweep(ctx, cx - reach, cx + reach, [
      [0, tone.a],
      [0.5, tone.b],
      [1, tone.c],
    ]),
  );
  // Two sparks chasing each other round it.
  for (const offset of [0, 0.5]) {
    const at = Math.floor(frac(t * 0.17 + offset) * STEPS);
    const x = PX[at] ?? cx;
    spark(ctx, x, PY[at] ?? cy, s, x < cx ? tone.a : tone.b);
  }
}

const COLS = 14;
const ROWS = 17;
/** The written lines: each a row of words, as widths in board units. */
const WORDS: readonly (readonly number[])[] = [
  [20, 34, 26],
  [42, 30],
  [30, 20],
  [22, 44, 26],
  [54, 30],
];
const WRITTEN = WORDS.reduce((sum, row) => sum + row.reduce((a, b) => a + b, 0), 0);

function paintTranscribing(scene: Scene) {
  const { ctx, cx, cy, s, t, tone } = scene;
  const pitch = 5.5 * s;
  const mid = (ROWS - 1) / 2;
  const lineX = cx - 8 * s;
  const gridX = lineX - 11 * s - (COLS - 1) * pitch;
  const gridY = cy - mid * pitch;

  floorGlow(scene, 100, tone.a, 0.26);
  ctx.globalCompositeOperation = "lighter";

  // A waveform on a dot matrix, scrolling towards the cursor line.
  for (let col = 0; col < COLS; col += 1) {
    const across = Math.sin((col / (COLS - 1)) * Math.PI);
    const reach =
      mid *
      clamp01(0.16 + 0.84 * Math.abs(wander(col * 0.62 - t * 2.6)) * (0.5 + 0.5 * across));
    for (let row = 0; row < ROWS; row += 1) {
      const distance = Math.abs(row - mid);
      const lit = clamp01(reach - distance + 0.6);
      const x = gridX + col * pitch;
      const y = gridY + row * pitch;
      ctx.globalAlpha = 0.13 + 0.87 * lit;
      ctx.fillStyle = rgba(mix(tone.b, tone.c, clamp01(distance / mid) ** 1.4));
      ctx.beginPath();
      ctx.arc(x, y, (1.05 + 0.75 * lit) * s, 0, TAU);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  // The cursor line, white-hot at its middle.
  const beam = ctx.createLinearGradient(0, cy - 48 * s, 0, cy + 48 * s);
  beam.addColorStop(0, rgba(tone.a, 0));
  beam.addColorStop(0.2, rgba(tone.a, 0.9));
  beam.addColorStop(0.5, rgba(HOT));
  beam.addColorStop(0.8, rgba(tone.a, 0.9));
  beam.addColorStop(1, rgba(tone.a, 0));
  ctx.fillStyle = beam;
  ctx.fillRect(lineX - 0.9 * s, cy - 48 * s, 1.8 * s, 96 * s);
  halo(ctx, lineX, cy, 20 * s, tone.b, 0.5 + 0.12 * Math.sin(t * 5));
  halo(ctx, lineX, cy, 5 * s, HOT, 0.9);

  // The text it writes: typed out word by word, held, then cleared.
  const cycle = t % 5.4;
  const typed = clamp01(cycle / 3.7) * WRITTEN;
  const fade = cycle > 4.8 ? 1 - (cycle - 4.8) / 0.6 : 1;
  const tall = 5.6 * s;
  let budget = typed;
  let caretX = lineX + 14 * s;
  let caretY = cy - 2 * 14.5 * s;
  let word = 0;
  for (let row = 0; row < WORDS.length && budget > 0; row += 1) {
    let x = lineX + 14 * s;
    const y = cy + (row - 2) * 14.5 * s;
    for (const full of WORDS[row] ?? []) {
      if (budget <= 0) break;
      const shown = Math.min(full, budget) * s;
      budget -= full;
      ctx.globalAlpha = fade * (word % 3 === 2 ? 0.7 : 0.95);
      ctx.fillStyle = rgba(word % 2 === 0 ? tone.b : tone.a);
      ctx.beginPath();
      ctx.roundRect(x, y - tall / 2, Math.max(tall, shown), tall, tall / 2);
      ctx.fill();
      caretX = x + Math.max(tall, shown) + 3.5 * s;
      caretY = y;
      x += (full + 6.5) * s;
      word += 1;
    }
  }
  if (cycle < 4.8 && Math.sin(t * 9) > -0.2) {
    ctx.globalAlpha = 1;
    ctx.fillStyle = rgba(mix(tone.b, HOT, 0.5));
    ctx.beginPath();
    ctx.roundRect(caretX, caretY - tall / 2, tall * 0.9, tall, tall / 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

const SPECKS = 150;
const RINGS = 7;

function paintNoiseFilter(scene: Scene) {
  const { ctx, cx, cy, s, t, tone } = scene;
  const mouth = cx - 4 * s;

  floorGlow(scene, 100, tone.a, 0.3);
  ctx.globalCompositeOperation = "lighter";
  halo(ctx, mouth, cy, 62 * s, tone.a, 0.2);

  // Loose specks, pulled in from the left and squeezed towards the cone.
  ctx.fillStyle = rgba(tone.b);
  for (let i = 0; i < SPECKS; i += 1) {
    const pace = hash(i + 100);
    const u = frac(hash(i) + t * (0.09 + 0.12 * pace));
    const spread = hash(i + 200) * 2 - 1;
    const x = lerp(cx - 112 * s, mouth - 8 * s, u ** 0.9);
    const y =
      cy +
      spread * (50 * (1 - u) ** 1.25 + 8) * s +
      Math.sin(t * 3 + i * 1.7) * 2.4 * s * (1 - u);
    ctx.globalAlpha =
      clamp01(u * 7) * (0.4 + 0.6 * hash(i + 300)) * (0.7 + 0.3 * Math.sin(t * 6 + i * 2.3));
    ctx.beginPath();
    ctx.arc(x, y, (0.55 + 1.05 * pace) * s, 0, TAU);
    ctx.fill();
  }

  // The cone, seen from the side: rings widening towards its mouth, a pulse
  // running through them.
  ctx.lineWidth = 1.1 * s;
  for (let k = 0; k < RINGS; k += 1) {
    const depth = k / (RINGS - 1);
    const tall = (13 + k * 6.8) * s;
    ctx.strokeStyle = rgba(mix(tone.a, tone.c, depth * 0.7));
    ctx.globalAlpha = (0.3 + 0.7 * depth) * (0.68 + 0.32 * Math.sin(t * 5 - k * 0.9));
    ctx.beginPath();
    ctx.ellipse(mouth - (RINGS - 1 - k) * 5 * s, cy, tall * 0.36, tall, 0, 0, TAU);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // What comes out: one clean wave, a ribbon turning as it goes. Solid, so its
  // near face covers its far one.
  ctx.globalCompositeOperation = "source-over";
  const steps = 84;
  const x0 = mouth + 2 * s;
  const length = 124 * s;
  for (let i = 0; i <= steps; i += 1) {
    const u = i / steps;
    const swell = clamp01(u * 5) ** 0.8 * (1 - 0.6 * u) * 42 * s;
    const phase = TAU * 1.72 * u - t * 3.2;
    PX[i] = x0 + u * length;
    PY[i] = cy - swell * Math.sin(phase);
    WY[i] = cy - swell * 0.94 * Math.sin(phase - 0.62 * (1 - u * 0.75)) - (PY[i] ?? 0);
  }
  ctx.lineWidth = 0.6 * s;
  for (let i = 0; i < steps; i += 1) {
    const thick = ((WY[i] ?? 0) + (WY[i + 1] ?? 0)) / 2;
    const k = clamp01(Math.abs(thick) / (11 * s));
    const color =
      thick > 0 ? mix(tone.b, tone.c, 0.25 + 0.75 * k) : mix(tone.a, tone.b, 0.6 * k);
    ctx.fillStyle = rgba(color);
    ctx.strokeStyle = ctx.fillStyle;
    ctx.beginPath();
    ctx.moveTo(PX[i] ?? 0, PY[i] ?? 0);
    ctx.lineTo(PX[i + 1] ?? 0, PY[i + 1] ?? 0);
    ctx.lineTo(PX[i + 1] ?? 0, (PY[i + 1] ?? 0) + (WY[i + 1] ?? 0));
    ctx.lineTo(PX[i] ?? 0, (PY[i] ?? 0) + (WY[i] ?? 0));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.strokeStyle = rgba(HOT, 0.9);
  ctx.lineWidth = 0.9 * s;
  ctx.beginPath();
  for (let i = 0; i <= steps; i += 1) {
    if (i === 0) ctx.moveTo(PX[i] ?? 0, PY[i] ?? 0);
    else ctx.lineTo(PX[i] ?? 0, PY[i] ?? 0);
  }
  ctx.stroke();
}

type Point = readonly [number, number];
/** The paper plane, nose up and to the right, in board units about its middle. */
const NOSE: Point = [50, -34];
const WING: Point = [-48, -9];
const NOTCH: Point = [-6, 12];
/** Where the crease from the nose meets the underside, on the nose–notch line. */
const FOLD: Point = [10, -1];
const KEEL: Point = [11, 38];

function paintSending(scene: Scene) {
  const { ctx, cx, cy, s, t, tone } = scene;
  const bob = Math.sin(t * 2.1) * 3 * s;
  const sway = Math.sin(t * 1.3) * 2.2 * s;
  const planeX = cx + 36 * s + sway;
  const planeY = cy - 1 * s + bob;

  floorGlow(scene, 96, tone.a, 0.32);
  ctx.globalCompositeOperation = "lighter";
  halo(ctx, planeX, planeY, 66 * s, tone.a, 0.22);

  // Speed lines: each a bright head falling behind, trailing a fading tail.
  ctx.save();
  ctx.translate(planeX, planeY);
  ctx.rotate(-0.1);
  ctx.lineCap = "round";
  for (let i = 0; i < 7; i += 1) {
    const u = frac(hash(i + 3) + t * (0.5 + 0.45 * hash(i + 11)));
    const y = (-20 + i * 8.2 + (hash(i + 20) - 0.5) * 4) * s;
    const head = (-30 - Math.abs(i - 3) * -3 - u * 62) * s;
    const tail = (22 + 40 * hash(i + 5)) * (0.35 + 0.65 * u) * s;
    const alpha = Math.sin(Math.PI * u) ** 0.7;
    const trail = ctx.createLinearGradient(head - tail, 0, head, 0);
    trail.addColorStop(0, rgba(tone.a, 0));
    trail.addColorStop(1, rgba(tone.b, 0.9 * alpha));
    ctx.strokeStyle = trail;
    ctx.lineWidth = (1 + 0.8 * hash(i + 7)) * s;
    ctx.beginPath();
    ctx.moveTo(head - tail, y);
    ctx.lineTo(head, y);
    ctx.stroke();
    halo(ctx, head, y, 5 * s, tone.b, 0.7 * alpha);
    halo(ctx, head, y, 1.9 * s, HOT, alpha);
  }
  ctx.restore();

  // The plane: three folded faces, solid, lit from above.
  ctx.globalCompositeOperation = "source-over";
  ctx.save();
  ctx.translate(planeX, planeY);
  ctx.rotate(Math.sin(t * 2.1 + 0.6) * 0.035);
  ctx.scale(s * 1.14, s * 1.14);
  ctx.lineJoin = "round";
  const face = (points: readonly Point[], from: RGB, to: RGB) => {
    const gradient = ctx.createLinearGradient(NOSE[0], NOSE[1], WING[0], KEEL[1]);
    gradient.addColorStop(0, rgba(from));
    gradient.addColorStop(1, rgba(to));
    ctx.fillStyle = gradient;
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    points.forEach(([x, y], index) => {
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };
  face([FOLD, NOTCH, KEEL], mix(tone.a, tone.c, 0.8), tone.c);
  face([NOSE, FOLD, KEEL], mix(tone.b, tone.a, 0.3), mix(tone.a, tone.c, 0.35));
  face([NOSE, WING, NOTCH], mix(tone.b, HOT, 0.62), mix(tone.a, tone.b, 0.3));
  // The lit top edge.
  ctx.strokeStyle = rgba(HOT, 0.85);
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(WING[0], WING[1]);
  ctx.lineTo(NOSE[0], NOSE[1]);
  ctx.stroke();
  ctx.restore();
}

export const PAINTERS: Record<VoiceStateKind, (scene: Scene) => void> = {
  listening: paintListening,
  thinking: paintThinking,
  speaking: paintSpeaking,
  recording: paintRecording,
  connecting: paintConnecting,
  transcribing: paintTranscribing,
  "noise-filter": paintNoiseFilter,
  sending: paintSending,
};
