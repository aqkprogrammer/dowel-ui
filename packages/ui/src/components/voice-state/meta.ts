import { defineMeta } from "@/registry/schema";

export const meta = defineMeta({
  name: "voice-state",
  title: "Voice State",
  description:
    "What a voice assistant is doing right now — listening, thinking, speaking, recording, connecting, transcribing, filtering noise or sending — as a glowing animated scene on a dark glass card.",
  category: "ai",
  status: "beta",
  dependencies: ["class-variance-authority"],
  registryDependencies: ["dither-canvas"],
  files: ["voice-state.tsx", "voice-state-engine.ts", "voice-state-scenes.ts"],
  a11y:
    'The root is a single role="status" region announcing the label (or `srLabel`; both default to the state\'s name), ' +
    "so a change of state is read out once. The artwork is aria-hidden. It reports ongoing state, so under reduced " +
    "motion it runs at half speed rather than stopping; it pauses off screen and in background tabs. The card is dark " +
    "in both themes and its label keeps well over 4.5:1 against it. The artwork never mirrors in right-to-left layouts. " +
    "Colour is never the only signal: every state has its own shape and its own name.",
  guidance: {
    useWhen: [
      "the centrepiece of a voice assistant, call or dictation screen, switching state as the turn moves on",
      "a gallery or status board of voice pipeline stages",
    ],
    avoidWhen: [
      "a true input meter drawn from the microphone's spectrum — use audio-visualizer",
      "a quiet inline wait inside running text — use ai-loader",
      "a light surface: the artwork is light on black, so use the card or a dark surface of your own",
    ],
    alternatives: ["audio-visualizer", "fluid-orb", "dot-matrix-loader"],
  },
  composesWith: ["voice-input", "audio-visualizer", "ai-prompt-input"],
  controls: {
    level: { min: 0, max: 1, step: 0.05 },
  },
});
