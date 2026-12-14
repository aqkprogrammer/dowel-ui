import { defineMeta } from "@/registry/schema";

export const meta = defineMeta({
  name: "voice-assistant",
  kind: "block",
  title: "Voice assistant",
  description:
    "A whole voice assistant screen: an animated stage for what the assistant is doing, the step the turn has reached, live captions, call controls — mute, interrupt, type instead, end — and the transcript beside it.",
  category: "ai",
  status: "beta",
  access: "pro",
  dependencies: [],
  registryDependencies: [
    "ai-conversation",
    "ai-message",
    "ai-prompt-input",
    "badge",
    "button",
    "label",
    "select",
    "switch",
    "toggle",
    "voice-state",
  ],
  files: ["voice-assistant.tsx"],
  a11y:
    "A section named after the assistant, with the transcript as a complementary landmark called " +
    "Transcript so it can be jumped to and skipped. A change of state is announced once, by the " +
    "stage's status region; the caption and the transcript are never live regions, because an " +
    "assistant that is already speaking aloud must not also be read aloud. The step the turn has " +
    "reached is an ordered list with aria-current, so progress is a position and not only a " +
    "picture. Mute and Type are toggle buttons that state whether they are pressed; connection is " +
    "written in words, not only coloured; the call time is a real <time>. Muting, losing the " +
    "connection and ending the call each change what the stage says as well as what it shows.",
  guidance: {
    useWhen: [
      "the main screen of a voice assistant, voice agent or call product",
      "a dictation or voice-message flow that needs live state, captions and a transcript",
    ],
    avoidWhen: [
      "a text chat with an optional microphone button — use ai-chat with voice-input",
      "only the animated state, inside a layout of your own — use voice-state",
    ],
    alternatives: ["ai-chat", "ai-workspace"],
  },
});
