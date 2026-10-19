# Butterfly Stream · Flyer

ID: fx-03a7edeffb57

## Visual preview
[Open the original live scene](/p/mamitha-baiju-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Butterfly Stream · Flyer. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[mamitha-baiju-main/src/components/ButterflyStream.tsx:58](../source-references/mamitha-baiju-main/src/components/ButterflyStream.tsx) (through line 116). Original project metadata and licensing files are retained in source-references/mamitha-baiju-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
Framer Motion, React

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
1. const combined = useTransform([journey, drift], ([s, d]: number[]) => ({ s, d }))
2. const x = useTransform(combined, ({ s, d }) => streamPoint(flyer.t, s, vw, vh, flyer, d).x)
3. const y = useTransform(combined, ({ s, d }) => streamPoint(flyer.t, s, vw, vh, flyer, d).y)
4. const rotate = useTransform(combined, ({ s, d }) => {
5. return heading + Math.sin(d * 9 + flyer.spin) * flyer.wobble
6. const opacity = useTransform(journey, (s) => {
7. const width = useTransform(journey, (s) => flyer.size * scale * streamScale(s, flyer.prominence))
8. <motion.div className="absolute top-0 left-0" style={{ x, y, opacity }}>
9. * scrolls beneath it. ONE animation-frame subscription drives the shared
10. * never went away. Butterfly sprites carry no filters and their wing-beat is
11. * twenty transform updates per frame and nothing else.

Source conditions: []
Related files: ./butterfly/ButterflyArt, ../lib/curve, ../lib/heroMotion

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-03a7edeffb57/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-03a7edeffb57/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
function Flyer({
  flyer,
  scale,
  drift,
}: {
  flyer: Flyer
  scale: number
  /** the ONE shared drift clock — see ButterflyStream */
  drift: MotionValue<number>
}) {
  const journey = useJourney()
  const { vw, vh } = useViewport()

  const combined = useTransform([journey, drift], ([s, d]: number[]) => ({ s, d }))

  const x = useTransform(combined, ({ s, d }) => streamPoint(flyer.t, s, vw, vh, flyer, d).x)
  const y = useTransform(combined, ({ s, d }) => streamPoint(flyer.t, s, vw, vh, flyer, d).y)
  const rotate = useTransform(combined, ({ s, d }) => {
    const heading = streamHeading(flyer.t, s, vw, vh, flyer, d)
    return heading + Math.sin(d * 9 + flyer.spin) * flyer.wobble
  })

  /* The intro arc: fully visible while the swarm holds, dissolving as the
     butterflies wander (BUTTERFLIES → MOVE → DISAPPEAR), gone while the hero
     comes forward, then the ribbon fades back in as it gathers. From s 0.3
     onward this is the original curve — held through the page, easing back
     only while section 02's ring is settled. */
  const opacity = useTransform(journey, (s) => {
    const introVis = Math.min(1, 1 - ramp(-0.75, -0.3, s) + ramp(0.04, 0.3, s))
    return introVis * (1 - 0.25 * Math.max(0, ramp(1.4, 1.7, s) - ramp(2.05, 2.35, s)))
  })

  const width = useTransform(journey, (s) => flyer.size * scale * streamScale(s, flyer.prominence))

  return (
    <motion.div className="absolute top-0 left-0" style={{ x, y, opacity }}>
      <motion.div className="-translate-x-1/2 -translate-y-1/2" style={{ rotate, width }}>
        <ButterflyGlyph
          id={`stream-${flyer.t}`}
          slot={flyer.slot}
          flap={flyer.flap}
          detail={flyer.size * scale > 20}
        />
      </motion.div>
    </motion.div>
  )
}

/**
 * The ribbon of butterflies that carries the page from section to section.
 *
 * It lives in a fixed layer so the formation stays continuous while content
 * scrolls beneath it. ONE animation-frame subscription drives the shared
 * drift clock for all twenty flyers — the previous version gave every flyer
 * its own per-frame callback, twenty standing rAF subscribers whose cost
 * never went away. Butterfly sprites carry no filters and their wing-beat is
 * compositor-only (see ButterflyArt), so the stream's steady-state cost is
 * twenty transform updates per frame and nothing else.
 */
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



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-03a7edeffb57/SKILL.md).
