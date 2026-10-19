# Sliding language switch thumb

ID: fx-7da823def9e8

## Visual preview
[Open the original live scene](/p/-Gireesh-Portfolio-master/). Trigger: Component mount or source timeline clock. Target: .thumb. Status: target absent in tested states.

## Description
Language state translates the toggle thumb 0 to100%; CSS eases .42s expo while labels change active ink.

Record type: motion / transition. Category: Visual treatments / Visual techniques.

## Original source and attribution
[-Gireesh-Portfolio-master/components/layout/LanguageToggle.tsx:1](../source-references/-Gireesh-Portfolio-master/components/layout/LanguageToggle.tsx) (through line 34). Original project metadata and licensing files are retained in source-references/-Gireesh-Portfolio-master. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/-Gireesh-Portfolio-master/ on the library server. To reuse the exact scene in another site, copy public/projects/-Gireesh-Portfolio-master, source-references/-Gireesh-Portfolio-master, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "gsap": "^3.15.0",
  "lenis": "^1.3.26",
  "next": "16.3.0",
  "react": "19.2.8",
  "react-dom": "19.2.8",
  "three": "^0.185.1"
}
```

## Animation breakdown
1. Language state translates the toggle thumb 0 to100%; CSS eases .42s expo while labels change active ink.

Source conditions: []
Related files: components/layout/LanguageToggle.module.css

## Reusable implementation
[Context player](../animations/visual-treatments/fx-7da823def9e8/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-7da823def9e8/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
"use client";

import { useLang } from "@/lib/i18n";
import styles from "./LanguageToggle.module.css";

/* EN | FR — lives inside the existing header, far right.
   A sliding indicator moves between the two; switching is pure React state,
   so scroll position and the active section are preserved. */
export default function LanguageToggle() {
  const { lang, setLang } = useLang();

  return (
    <div className={styles.toggle} role="group" aria-label="Language">
      <span
        className={styles.thumb}
        style={{ transform: `translateX(${lang === "fr" ? "100%" : "0%"})` }}
        aria-hidden="true"
      />
      {(["en", "fr"] as const).map((l) => (
        <button
          key={l}
          type="button"
          className={`${styles.opt} ${lang === l ? styles.on : ""}`}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          lang={l}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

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

Dynamic route requires parameters: app/work/[slug]/page.tsx
Next server behavior uses a browser adapter; Declared next/font/google families, weights, styles and CSS variables are restored from local licensed Fontsource files. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-7da823def9e8/SKILL.md).
