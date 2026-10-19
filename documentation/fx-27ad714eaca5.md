# Procedural torn paper with frayed illuminated rim

ID: fx-27ad714eaca5

## Visual preview
[Open the original live scene](/p/Enigma-main/). Trigger: Component mount or source timeline clock. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Seeded wandering rip combines slow sweep, tremor, notches and fine fray. SVG fractal displacement frays vertically, white rim catches light and upper sheet casts soft shadow. A matched mask hides portrait lower body.

Record type: motion / transition. Category: Visual treatments / Visual techniques.

## Original source and attribution
[Enigma-main/src/components/paper/TornEdge.tsx:25](../source-references/Enigma-main/src/components/paper/TornEdge.tsx) (through line 103). Original project metadata and licensing files are retained in source-references/Enigma-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
Three.js, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Enigma-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Enigma-main, source-references/Enigma-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "framer-motion": "^12.9.0",
  "lenis": "^1.2.3",
  "next": "^15.3.0",
  "react": "^19.1.0",
  "react-dom": "^19.1.0"
}
```

## Animation breakdown
1. Seeded wandering rip combines slow sweep, tremor, notches and fine fray. SVG fractal displacement frays vertically, white rim catches light and upper sheet casts soft shadow. A matched mask hides portrait lower body.

Source conditions: []
Related files: src/lib/tear.ts

## Reusable implementation
[Context player](../animations/visual-treatments/fx-27ad714eaca5/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-27ad714eaca5/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
/**
 * A hand-torn edge.
 *
 * Three things are doing the work, and all three are needed — drop any one and
 * it collapses back into an SVG divider:
 *
 *   1. the wandering line     (see lib/tear.ts — sweep + tremor + notches)
 *   2. a displacement filter  fractal noise pushed hard on the vertical axis,
 *                             which frays the silhouette at the pixel level
 *                             the way separated paper fibres actually look
 *   3. the white rim          exposed fibre catching the light, plus the soft
 *                             shadow the upper sheet casts onto the one below
 */
export default function TornEdge({
  side,
  color = 'var(--color-noir)',
  seed,
  height = 110,
  bandHeight = 'clamp(2.5rem, 7.5vw, 8.125rem)',
  roughness = 0.72,
  className = '',
}: Props) {
  const pts = tearPoints({ width: VB_W, height, seed, roughness, detail: 150 })
  const shape = side === 'top' ? fillBelow(pts, VB_W, height) : fillAbove(pts, VB_W)
  const line = tearCurve(pts)

  const fray = `fray-${seed}`
  const blur = `soften-${seed}`
  const rimShift = side === 'top' ? -2.6 : 2.6
  const shadeShift = side === 'top' ? -9 : 9

  return (
    <svg
      className={`block w-full ${className}`}
      viewBox={`0 0 ${VB_W} ${height}`}
      style={{ height: bandHeight }}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id={fray} x="-4%" y="-40%" width="108%" height="180%" colorInterpolationFilters="sRGB">
          {/* Stretched frequency: fine across x, coarse across y, so the noise
              pulls the edge sideways into fibres instead of blurring it. */}
          <feTurbulence type="fractalNoise" baseFrequency="0.028 0.6" numOctaves="4" seed={seed} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id={blur} x="-4%" y="-40%" width="108%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* The sheet above casts a soft shadow onto the sheet below. */}
      <path
        d={line}
        fill="none"
        stroke="rgba(48, 42, 32, 0.20)"
        strokeWidth="9"
        transform={`translate(0 ${shadeShift})`}
        filter={`url(#${blur})`}
      />

      <g filter={`url(#${fray})`}>
        {/* Exposed fibre, mostly hidden under the dark shape — only the ragged
            sliver that escapes it reads, which is exactly the real effect. */}
        <path
          d={line}
          fill="none"
          stroke="#fffdf7"
          strokeWidth="4"
          strokeOpacity="0.95"
          transform={`translate(0 ${rimShift})`}
        />
        <path d={shape} fill={color} />
      </g>
    </svg>
  )
}

```

## Customization
- `frequency: fine across x`

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.

Next server behavior uses a browser adapter; next/font classes use fallback fonts. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-27ad714eaca5/SKILL.md).
