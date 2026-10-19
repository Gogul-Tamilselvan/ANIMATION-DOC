# Screen Section · Surface

ID: fx-a1b3dc97bc11

## Visual preview
[Open the original live scene](/p/mamitha-baiju-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Screen Section · Surface. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: static visual technique. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[mamitha-baiju-main/src/components/ScreenSection.tsx:201](../source-references/mamitha-baiju-main/src/components/ScreenSection.tsx) (through line 321). Original project metadata and licensing files are retained in source-references/mamitha-baiju-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
Framer Motion, Canvas 2D, React

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/mamitha-baiju-main/ on the library server. To reuse the exact scene in another site, copy public/projects/mamitha-baiju-main, source-references/mamitha-baiju-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "framer-motion": "^12.23.12",
  "lucide-react": "^0.469.0",
  "react": "^18.3.1",
  "react-dom": "^18.3.1"
}
```

## Animation breakdown
1. function Surface({
  section,
  registerCanvas,
  stripIndex,
  count,
  width,
  typeScale,
}: {
  section: ScreenSectionConfig
  registerCanvas: RegisterCanvas
  stripIndex: number
  count: number
  width: number
  /** phones read the same surface from much further away, proportionally —
      the copy scales up while every position stays put */
  typeScale: number
}) {
  const videoLeft = section.videoSide === 'left'
  const copyX = COPY_X[videoLeft ? 'right' : 'left']
  const ts = typeScale
  const fs = (cqw: number, vh: number) => `min(${cqw * ts}cqw, ${vh * ts}vh)`

  /* zone and strip windows in surface px → this strip's slice of the z

Source conditions: []
Related files: ../config/screenLayout, ../lib/curve, ../lib/heroMotion

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-a1b3dc97bc11/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-a1b3dc97bc11/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
function Surface({
  section,
  registerCanvas,
  stripIndex,
  count,
  width,
  typeScale,
}: {
  section: ScreenSectionConfig
  registerCanvas: RegisterCanvas
  stripIndex: number
  count: number
  width: number
  /** phones read the same surface from much further away, proportionally —
      the copy scales up while every position stays put */
  typeScale: number
}) {
  const videoLeft = section.videoSide === 'left'
  const copyX = COPY_X[videoLeft ? 'right' : 'left']
  const ts = typeScale
  const fs = (cqw: number, vh: number) => `min(${cqw * ts}cqw, ${vh * ts}vh)`

  /* zone and strip windows in surface px → this strip's slice of the zone */
  const zoneL = (videoLeft ? -12 : 100 - SEAM) * 0.01 * width
  const zoneW = (SEAM + 12) * 0.01 * width
  const stripW = width / count
  const OVERLAP = 2.5
  const winL = stripIndex * stripW - OVERLAP
  const winR = (stripIndex + 1) * stripW + OVERLAP
  const interL = Math.max(zoneL, winL)
  const interR = Math.min(zoneL + zoneW, winR)
  const slice =
    interR > interL ? { a: (interL - zoneL) / zoneW, b: (interR - zoneL) / zoneW } : null

  return (
    <>
      <div
        className="absolute inset-y-0"
        style={{ left: '-12%', width: '124%', background: PALETTE.paper }}
      />
      <div
        className="absolute inset-y-0"
        style={
          videoLeft
            ? { left: `${SEAM}%`, width: `${100 - SEAM + 12}%`, background: section.panel.bg }
            : { left: '-12%', width: `${100 - SEAM + 12}%`, background: section.panel.bg }
        }
      />

      {slice && (
        <canvas
          ref={(el) => registerCanvas(el, slice)}
          className="absolute inset-y-0"
          style={{ left: interL, width: interR - interL, height: '100%' }}
          aria-label="Mamitha dancing"
        />
      )}

      {/* ------------------------------------------------- the editorial copy */}
      <span
        className="label absolute text-[#0d0d0d]"
        style={{ left: `${copyX}%`, top: `${COPY_Y.label}%`, fontSize: fs(0.62, 0.89) }}
      >
        {section.copy.label}
      </span>

      <h2
        className="font-heavy absolute leading-none whitespace-nowrap uppercase"
        style={{
          left: `${copyX - 0.3}%`,
          top: `${COPY_Y.title}%`,
          fontSize: fs(4.6, 6.6),
          letterSpacing: '0.005em',
          color: PALETTE.ink,
        }}
      >
        {section.copy.title}
      </h2>

      {section.copy.lines.map((line, i) => (
        <p
          key={line}
          className="font-ui absolute leading-none font-semibold tracking-[-0.015em]"
          style={{
            left: `${copyX}%`,
            top: `${COPY_Y.lines + i * COPY_Y.lineStep * ts}%`,
            fontSize: fs(1.5, 2.15),
            color: PALETTE.ink,
          }}
        >
          {line}
        </p>
      ))}

      <p
        className="font-ui absolute leading-[1.55] font-medium"
        style={{
          left: `${copyX}%`,
          top: `${COPY_Y.body + (ts - 1) * 6}%`,
          width: `${Math.min(COPY_Y.bodyWidth * ts, 42)}%`,
          fontSize: fs(1.05, 1.5),
          color: section.panel.soft,
        }}
      >
        {section.copy.body}
      </p>

      {/* glass: falloff toward the receding centre, then a soft sheen */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: GLASS_FALLOFF, mixBlendMode: 'multiply' }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: GLASS_SHEEN, mixBlendMode: 'screen' }}
      />
    </>
  )
}

/** One vertical strip of the cylinder. */
```

## Customization
- `count: number`

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-a1b3dc97bc11/SKILL.md).
