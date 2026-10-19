# Site Footer · Site Footer

ID: fx-72afc8c27d3f

## Visual preview
[Open the original live scene](/p/Project1-main/). Trigger: Viewport intersection. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Site Footer · Site Footer. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Typography / Text and typography animations.

## Original source and attribution
[Project1-main/src/components/footer/SiteFooter.tsx:39](../source-references/Project1-main/src/components/footer/SiteFooter.tsx) (through line 139). Original project metadata and licensing files are retained in source-references/Project1-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
Framer Motion, React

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
1. show: { transition: { delayChildren: reduced ? 0 : 0.06 } },
2. hidden: { opacity: 0, y: 22 },
3. opacity: 1,
4. transition: reduced ? { duration: 0 } : { duration: 0.95, delay: i * 0.14, ease: ease.paper },
5. {/* Behind everything, drifting. Same phase-stable CSS animation as the
6. <div className="marquee-track" style={{ ['--marquee-duration' as string]: DRIFT }}>
7. {Array.from({ length: COPIES }, (_, i) => (

Source conditions: []
Related files: @/config/site, @/config/assets, @/lib/motion, @/lib/hooks, @/components/paper/TornEdge, ./ConnectCTA

## Reusable implementation
[Context player](../animations/typography/fx-72afc8c27d3f/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/typography/fx-72afc8c27d3f/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
export default function SiteFooter() {
  const reduced = usePrefersReducedMotion()
  const phrase = site.footer.marquee.join('  —  ')

  const group: Variants = {
    hidden: {},
    show: { transition: { delayChildren: reduced ? 0 : 0.06 } },
  }
  const item: Variants = {
    hidden: { opacity: 0, y: 22 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: reduced ? { duration: 0 } : { duration: 0.95, delay: i * 0.14, ease: ease.paper },
    }),
  }

  return (
    <footer id="contact" className="relative w-full" aria-label="Contact">
      <div className="relative overflow-hidden pb-[clamp(2.5rem,6vw,5rem)] pt-[clamp(4rem,11vw,9rem)]">
        {/* Behind everything, drifting. Same phase-stable CSS animation as the
            poster above — see `.marquee-track` in globals.css. */}
        <div
          className="footer-marquee pointer-events-none absolute inset-0 flex items-center"
          aria-hidden="true"
        >
          <div className="marquee-track" style={{ ['--marquee-duration' as string]: DRIFT }}>
            {Array.from({ length: COPIES }, (_, i) => (
              <span
                key={i}
                className="display whitespace-nowrap"
                style={{ fontSize: 'clamp(2.25rem, 8vw, 10rem)', letterSpacing: '-0.03em', paddingRight: '0.4em' }}
              >
                {phrase}
              </span>
            ))}
          </div>
        </div>

        <motion.div
          className="relative z-10 mx-auto max-w-[112rem] px-[max(1.5rem,7vw)]"
          variants={group}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {/* The ask leads. Both lines sit under it — the availability line
              first, then the invitation — and the entrance follows the same
              order, so the heading is what arrives and the copy is what
              explains it. */}
          <motion.h2 className="m-0" variants={item} custom={0}>
            <ConnectCTA />
          </motion.h2>

          <motion.p
            className="eyebrow m-0 mt-[1.15em] text-ink"
            style={{ fontSize: 'clamp(0.6875rem,1vw,0.875rem)', letterSpacing: '0.18em' }}
            variants={item}
            custom={1}
          >
            {site.firstName} {site.connect.status}.
          </motion.p>

          <motion.p
            className="body-copy copy m-0 mt-[0.85em] text-graphite"
            variants={item}
            custom={2}
          >
            {site.footer.sub}
          </motion.p>

          <motion.div
            className="mt-[clamp(3rem,8vw,6rem)] flex flex-wrap items-end justify-between gap-[clamp(1.5rem,4vw,3rem)]"
            variants={item}
            custom={3}
          >
            <Signature />
            <SocialRow />
          </motion.div>
        </motion.div>
      </div>

      {/* The page physically ends. */}
      <TornEdge side="top" seed={73} roughness={0.76} />
      <div className="on-noir bg-noir px-[max(1.5rem,7vw)] pb-[clamp(1.75rem,4vw,3rem)] pt-[clamp(0.5rem,1.5vw,1rem)]">
        <p
          className="meta m-0 text-white/45"
          style={{ fontSize: 'clamp(0.625rem,0.85vw,0.75rem)', letterSpacing: '0.14em' }}
        >
          © {site.year} {site.firstName}
        </p>
      </div>
    </footer>
  )
}

/**
 * The designer signing the last page — in the hand that writes on the
 * photographs, under a red tick. Deliberately not an avatar. Drop a signature
 * graphic into `assets.signature` and it takes this exact place.
 */
```

## Customization
- `duration: 0 `
- `duration: 0.95`
- `delay: i * 0.14`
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
[Use the reproduction skill](../skills/fx-72afc8c27d3f/SKILL.md).
