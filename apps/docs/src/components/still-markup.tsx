"use client";

import { VOICE_STATES, VoiceState, type VoiceStateKind } from "@dowel-ui/react/voice-state";
import { useEffect, useRef, type ComponentPropsWithRef } from "react";
import { createRoot } from "react-dom/client";

/**
 * A licensed block's build-time markup, with the pictures it cannot carry.
 *
 * A still is markup and nothing else, which is the point of it: the block's
 * code never reaches the browser. But markup cannot hold what a canvas drew, so
 * a block built around `voice-state` arrives as an empty card with a caption.
 *
 * `voice-state` is a free component — its source is already public — so each
 * one in the still is swapped for the real thing, which then draws itself. The
 * block around it stays exactly as inert as it was: nothing of the licensed
 * source is imported here, only what the markup says about the stage it held.
 */
export interface StillMarkupProps extends Omit<
  ComponentPropsWithRef<"div">,
  "children" | "dangerouslySetInnerHTML" | "ref"
> {
  html: string;
}

function isVoiceState(value: string | undefined): value is VoiceStateKind {
  return (VOICE_STATES as readonly string[]).includes(value ?? "");
}

export function StillMarkup({ html, ...props }: StillMarkupProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const swaps = [...container.querySelectorAll<HTMLElement>('[data-slot="voice-state"]')].map(
      (still) => {
        const state = still.dataset.state;
        const label = still.querySelector('[data-slot="voice-state-label"]')?.textContent;

        // `display: contents`, so the stage is laid out by the block's own
        // markup as if this wrapper were not there.
        const host = document.createElement("div");
        host.style.display = "contents";
        still.replaceWith(host);

        const root = createRoot(host);
        root.render(
          <VoiceState
            state={isVoiceState(state) ? state : "listening"}
            variant={still.dataset.variant === "plain" ? "plain" : "card"}
            // The still's classes already carry its size and whatever the
            // block added, so they are passed through rather than re-derived.
            className={still.className}
            label={label ?? ""}
            // A stage the block has put to rest stays at rest.
            level={"rest" in still.dataset ? 0 : undefined}
          />,
        );

        return { still, host, root };
      },
    );

    return () => {
      for (const { still, host, root } of swaps) {
        // Put the markup back as it was, so running this effect twice — as
        // development does — finds the same stills the second time.
        host.replaceWith(still);
        // Not during React's own commit, which is when cleanup runs.
        queueMicrotask(() => {
          root.unmount();
        });
      }
    };
  }, [html]);

  return <div ref={ref} inert dangerouslySetInnerHTML={{ __html: html }} {...props} />;
}
