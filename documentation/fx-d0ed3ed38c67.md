# Studio Section · Studio Section

ID: fx-d0ed3ed38c67

## Visual preview
[Open the original live scene](/p/Project1-main/). Trigger: Viewport intersection. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Studio Section · Studio Section. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Typography / Text and typography animations.

## Original source and attribution
[Project1-main/src/components/studio/StudioSection.tsx:32](../source-references/Project1-main/src/components/studio/StudioSection.tsx) (through line 99). Original project metadata and licensing files are retained in source-references/Project1-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
Framer Motion, WebGL / Three.js, React

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Project1-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Project1-main, source-references/Project1-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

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
1. show: { transition: { delayChildren: reduced ? 0 : 0.05 } },
2. hidden: { opacity: 0, y: 18 },
3. opacity: 1,
4. transition: reduced ? { duration: 0 } : { duration: 0.9, ease: ease.paper },
5. * Placed, not flown in: opacity and a few pixels of lift, one after another.
6. * No spring, no rotation on entry — the resting angle is where each card
7. hidden: { opacity: 0, y: 26 },
8. opacity: 1,
9. transition: reduced
10. ? { duration: 0 }
11. : { duration: 1.05, delay: 0.28 + i * 0.16, ease: ease.paper },

Source conditions: []
Related files: @/config/site, @/config/assets, @/lib/motion, @/lib/hooks, ./StudioTitle, ./PolaroidCard, ./Lightbox

## Reusable implementation
[Context player](../animations/typography/fx-d0ed3ed38c67/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/typography/fx-d0ed3ed38c67/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
export default function StudioSection() {
  const reduced = usePrefersReducedMotion()
  const [open, setOpen] = useState<number | null>(null)

  const items: Polaroid[] = site.studio.items.map((item, i) => ({
    ...item,
    src: assets.studio[i] ?? null,
  }))

  const group: Variants = {
    hidden: {},
    show: { transition: { delayChildren: reduced ? 0 : 0.05 } },
  }

  const title: Variants = {
    hidden: { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: reduced ? { duration: 0 } : { duration: 0.9, ease: ease.paper },
    },
  }

  /**
   * Placed, not flown in: opacity and a few pixels of lift, one after another.
   * No spring, no rotation on entry — the resting angle is where each card
   * already is, so it settles rather than swings into position.
   */
  const card: Variants = {
    hidden: { opacity: 0, y: 26 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: reduced
        ? { duration: 0 }
        : { duration: 1.05, delay: 0.28 + i * 0.16, ease: ease.paper },
    }),
  }

  return (
    <section
      id="studio"
      className="relative w-full pt-[clamp(1rem,4vw,4rem)] pb-[clamp(4rem,11vw,9rem)]"
      aria-label={site.studio.heading}
    >
      <motion.div
        className="relative z-10 mx-auto max-w-[112rem] px-[max(1.25rem,5vw)]"
        variants={group}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        <StudioTitle text={site.studio.heading} variants={title} />

        {/* Layout lives in `.studio-row` — it changes shape at 1024px and that
            is a media query’s job, not a class list’s. */}
        <div className="studio-row">
          {items.map((item, i) => (
            <PolaroidCard key={item.quote} item={item} index={i} variants={card} onOpen={setOpen} />
          ))}
        </div>
      </motion.div>

      <Lightbox items={items} open={open} onClose={() => setOpen(null)} />
    </section>
  )
}

```

## Customization
- `duration: 0 `
- `duration: 0.9`
- `ease: ease.paper `
- `duration: 0 `
- `duration: 1.05`
- `delay: 0.28 + i * 0.16`
- `ease: ease.paper `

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
[Use the reproduction skill](../skills/fx-d0ed3ed38c67/SKILL.md).
