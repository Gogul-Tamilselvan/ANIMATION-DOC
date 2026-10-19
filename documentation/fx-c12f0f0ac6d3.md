# Character Orbit — original sequence

ID: fx-c12f0f0ac6d3

## Visual preview
[Open the original live scene](/p/AVENGERS-DOOMSDAY--main/). Trigger: Scroll position; reversible where the source maps progress. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Section 2 — the six character cards.  Real DOM <video> panels (autoplay · loop · muted · playsInline, object-fit cover, no controls) orbit the central WebGL Doom model. As `signals.showcase` scrubs, the ring rotates; each card eases to the front (large, bright, glowing) then behind the model (small, dim, blurred). Depth is REAL: the wrapper creates no stacking context, so each card's z-index straddles the transparent atmosphere canvas (z3) — front cards (z4) over the model, back cards (z2) genuinely behind it. Videos live in fixed DOM slots and only pause when the section is off-screen, so they never restart, reload, or flicker while orbiting.

Record type: motion / transition. Category: WebGL & shaders / WebGL & shaders.

## Original source and attribution
[AVENGERS-DOOMSDAY--main/components/overlays/CharacterOrbit.tsx:1](../source-references/AVENGERS-DOOMSDAY--main/components/overlays/CharacterOrbit.tsx) (through line 179). Original project metadata and licensing files are retained in source-references/AVENGERS-DOOMSDAY--main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, WebGL, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/AVENGERS-DOOMSDAY--main/ on the library server. To reuse the exact scene in another site, copy public/projects/AVENGERS-DOOMSDAY--main, source-references/AVENGERS-DOOMSDAY--main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "@react-three/drei": "^10.7.7",
  "@react-three/fiber": "^9.6.1",
  "@react-three/postprocessing": "^3.0.4",
  "framer-motion": "^12.42.2",
  "gsap": "^3.15.0",
  "lenis": "^1.3.25",
  "next": "16.2.11",
  "postprocessing": "^6.39.3",
  "react": "19.2.4",
  "react-dom": "19.2.4",
  "three": "^0.185.1",
  "zustand": "^5.0.14"
}
```

## Animation breakdown
1. Section 2 — the six character cards.  Real DOM <video> panels (autoplay · loop · muted · playsInline, object-fit cover, no controls) orbit the central WebGL Doom model. As `signals.showcase` scrubs, the ring rotates; each card eases to the front (large, bright, glowing) then behind the model (small, dim, blurred). Depth is REAL: the wrapper creates no stacking context, so each card's z-index straddles the transparent atmosphere canvas (z3) — front cards (z4) over the model, back cards (z2) genuinely behind it. Videos live in fixed DOM slots and only pause when the section is off-screen, so they never restart, reload, or flicker while orbiting.
2. const TAU = Math.PI * 2;
3. const N = CHARACTERS.length;

Source conditions: []
Related files: components/overlays/orbit.module.css

## Reusable implementation
[Context player](../animations/webgl-shaders/fx-c12f0f0ac6d3/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/webgl-shaders/fx-c12f0f0ac6d3/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
"use client";

import { useEffect, useRef } from "react";
import { signals } from "@/lib/signals";
import { useRaf } from "@/lib/useRaf";
import styles from "./orbit.module.css";

/**
 * Section 2 — the six character cards.
 *
 * Real DOM <video> panels (autoplay · loop · muted · playsInline, object-fit
 * cover, no controls) orbit the central WebGL Doom model. As `signals.showcase`
 * scrubs, the ring rotates; each card eases to the front (large, bright, glowing)
 * then behind the model (small, dim, blurred). Depth is REAL: the wrapper creates
 * no stacking context, so each card's z-index straddles the transparent atmosphere
 * canvas (z3) — front cards (z4) over the model, back cards (z2) genuinely behind
 * it. Videos live in fixed DOM slots and only pause when the section is off-screen,
 * so they never restart, reload, or flicker while orbiting.
 */
interface Character {
  slug: string;
  name: string;
  desc: string;
}

// Identified from the uploaded clips. Names/copy are trivially editable here.
const CHARACTERS: Character[] = [
  {
    slug: "doom",
    name: "Doctor Doom",
    desc: "The iron-willed sovereign of Latveria — master of science and sorcery, bending every reality to his design.",
  },
  {
    slug: "blackpanther",
    name: "Black Panther",
    desc: "Wakanda's fearless protector, striking with the speed, precision, and fury of the panther goddess.",
  },
  {
    slug: "cyclops",
    name: "Cyclops",
    desc: "Field leader of the X-Men, unleashing devastating optic force with unshakable discipline and resolve.",
  },
  {
    slug: "mystique",
    name: "Mystique",
    desc: "The shape-shifting infiltrator who can wear any face — trusted by none, lethal in every form she takes.",
  },
  {
    slug: "gambit",
    name: "Gambit",
    desc: "The Ragin' Cajun — charging every card with explosive kinetic energy and every fight with reckless charm.",
  },
  {
    slug: "namor",
    name: "Namor",
    desc: "The winged sovereign of Talokan — as ancient as the deep and as merciless as the tide he commands.",
  },
];

const TAU = Math.PI * 2;
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export default function CharacterOrbit() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // Guarantee muted inline playback (works around React not always reflecting the
  // `muted` attribute) so programmatic play() is never blocked by autoplay policy.
  useEffect(() => {
    videoRefs.current.forEach((v) => {
      if (!v) return;
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
    });
  }, []);

  useRaf(() => {
    const s = signals.showcase;
    const t = signals.time;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const wantPlay = s > 0.006; // play while the section is (near) visible
    const Rx = vw * 0.3; // horizontal orbit radius
    const Ry = vh * 0.15; // vertical tilt (front lower, back higher)
    const base = s * TAU * 0.85 + t * 0.045; // scroll rotates the ring + slow idle
    const N = CHARACTERS.length;

    for (let i = 0; i < N; i++) {
      const vid = videoRefs.current[i];
      if (vid) {
        if (wantPlay && vid.paused) vid.play().catch(() => {});
        else if (!wantPlay && s < 0.002 && !vid.paused) vid.pause();
      }

      const card = cardRefs.current[i];
      if (!card) continue;

      // staggered fly-in from the right as the section rises
      const enterAt = 0.05 + i * 0.055;
      const enter = smoothstep(enterAt, enterAt + 0.16, s);
      if (enter <= 0.001) {
        if (card.style.visibility !== "hidden") card.style.visibility = "hidden";
        continue;
      }
      card.style.visibility = "visible";

      const theta = base + i * (TAU / N);
      const d = Math.cos(theta); // 1 = front, -1 = behind the model
      const depth01 = (d + 1) / 2; // 0 back .. 1 front
      const x = Math.sin(theta) * Rx;
      const y = d * Ry;
      const scale = lerp(0.6, 1.06, depth01) * lerp(0.5, 1, enter);
      const rotY = -Math.sin(theta) * 12; // subtle turn
      const enterX = (1 - enter) * (vw * 0.55);

      card.style.transform =
        `translate(-50%, -50%) perspective(1100px) translate3d(${(x + enterX).toFixed(1)}px, ${y.toFixed(1)}px, 0)` +
        ` rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      card.style.opacity = (lerp(0.32, 1, depth01) * enter).toFixed(3);
      // straddle the atmosphere/model canvas (z3): front over, back behind
      card.style.zIndex = d > 0 ? "4" : "2";
      // depth blur on the far cards
      card.style.filter = d < -0.05 ? `blur(${(-d * 3).toFixed(2)}px)` : "none";
      // green glow strongest on the front-most card
      card.style.setProperty("--glow", smoothstep(0.55, 1, depth01).toFixed(3));
    }
  });

  return (
    <div className={styles.layer} aria-hidden>
      {CHARACTERS.map((c, i) => (
        <div
          key={c.slug}
          className={styles.card}
          ref={(el) => {
            cardRefs.current[i] = el;
          }}
          style={{ visibility: "hidden" }}
        >
          <video
            ref={(el) => {
              if (el) {
                el.muted = true;
                el.playsInline = true;
              }
              videoRefs.current[i] = el;
            }}
            className={styles.video}
            src={`/videos/char-${c.slug}.mp4`}
            poster={`/videos/char-${c.slug}-poster.jpg`}
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
          />
          <div className={styles.grad} />
          <div className={styles.frame} />
          <div className={styles.tick}>
            <span className={styles.dot} />
            {`0${i + 1} · Doomsday`}
          </div>
          <div className={styles.info}>
            <div className={styles.name}>{c.name}</div>
            <div className={styles.desc}>{c.desc}</div>
          </div>
        </div>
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

Next server behavior uses a browser adapter; Declared next/font/google families, weights, styles and CSS variables are restored from local licensed Fontsource files. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-c12f0f0ac6d3/SKILL.md).
