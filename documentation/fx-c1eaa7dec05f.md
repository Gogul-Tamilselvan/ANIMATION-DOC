# Sound Toggle — original sequence

ID: fx-c1eaa7dec05f

## Visual preview
[Open the original live scene](/p/Bahubali-main/). Trigger: Component mount or source timeline clock. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
A whisper-quiet ambience control. Browsers block autoplay-with-sound, so the ambient bed only starts on this deliberate gesture, fading up gently. The four bars animate while playing (equaliser), settle when muted.

Record type: motion / transition. Category: Visual treatments / Visual techniques.

## Original source and attribution
[Bahubali-main/src/components/hero/SoundToggle.tsx:1](../source-references/Bahubali-main/src/components/hero/SoundToggle.tsx) (through line 72). Original project metadata and licensing files are retained in source-references/Bahubali-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, requestAnimationFrame, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Bahubali-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Bahubali-main, source-references/Bahubali-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "gsap": "^3.15.0",
  "lenis": "^1.3.25",
  "next": "16.2.10",
  "react": "19.2.4",
  "react-dom": "19.2.4"
}
```

## Animation breakdown
1. A whisper-quiet ambience control. Browsers block autoplay-with-sound, so the ambient bed only starts on this deliberate gesture, fading up gently. The four bars animate while playing (equaliser), settle when muted.

Source conditions: []
Related files: src/lib/audio-cues.ts, src/lib/hero-config.ts

## Reusable implementation
[Context player](../animations/visual-treatments/fx-c1eaa7dec05f/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-c1eaa7dec05f/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
"use client";

import { forwardRef, useRef, useState } from "react";
import { MEDIA } from "@/lib/hero-config";
import { audioBus } from "@/lib/audio-cues";

/**
 * A whisper-quiet ambience control. Browsers block autoplay-with-sound, so the
 * ambient bed only starts on this deliberate gesture, fading up gently. The
 * four bars animate while playing (equaliser), settle when muted.
 */
const SoundToggle = forwardRef<HTMLDivElement, { className?: string }>(
  function SoundToggle({ className }, ref) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [on, setOn] = useState(false);

    const toggle = async () => {
      if (on) {
        audioBus.disable();
        audioRef.current?.pause();
        setOn(false);
        return;
      }

      // Enable the synthesized cue bus (thunder/impacts) under this gesture.
      audioBus.enable();
      setOn(true);

      // Best-effort ambient bed. The source track is near-silent, so the duel's
      // synthesized cues carry the sound design.
      const audio = audioRef.current;
      if (audio) {
        try {
          audio.volume = 0;
          await audio.play();
          const start = performance.now();
          const fade = (now: number) => {
            const k = Math.min(1, (now - start) / 1400);
            audio.volume = 0.4 * k;
            if (k < 1) requestAnimationFrame(fade);
          };
          requestAnimationFrame(fade);
        } catch {
          /* autoplay policy — the cue bus still works */
        }
      }
    };

    return (
      <div ref={ref} className={`sound-toggle ${className ?? ""}`}>
        <button
          type="button"
          onClick={toggle}
          data-cursor="hover"
          aria-pressed={on}
          aria-label={on ? "Mute ambience" : "Play ambience"}
          className={`sound-toggle__btn ${on ? "is-on" : ""}`}
        >
          <span />
          <span />
          <span />
          <span />
        </button>
        <span className="sound-toggle__label">{on ? "Sound" : "Silence"}</span>
        <audio ref={audioRef} src={MEDIA.ambient} loop preload="auto" />
      </div>
    );
  },
);

export default SoundToggle;

```

## Customization
Follow the concrete values in the source excerpt. Do not invent a universal duration or easing for this effect.

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.

Next server behavior uses a browser adapter; Declared next/font/google families, weights, styles and CSS variables are restored from local licensed Fontsource files. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-c1eaa7dec05f/SKILL.md).
