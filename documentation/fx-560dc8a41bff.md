# Gallery image zoom and caption reveal

ID: fx-560dc8a41bff

## Visual preview
[Open the original live scene](/p/R-VERIE-A-Waking-Dream-main/). Trigger: Pointer / viewport / scroll according to component. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Image scales to 1.07 over 1200ms; gradient strengthens and caption rises/fades over 500ms on group hover.

Record type: motion / transition. Category: Images & media / Image interactions.

## Original source and attribution
[R-VERIE-A-Waking-Dream-main/src/components/sections/Gallery.tsx:53](../source-references/R-VERIE-A-Waking-Dream-main/src/components/sections/Gallery.tsx) (through line 113). Original project metadata and licensing files are retained in source-references/R-VERIE-A-Waking-Dream-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, Framer Motion

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/R-VERIE-A-Waking-Dream-main/ on the library server. To reuse the exact scene in another site, copy public/projects/R-VERIE-A-Waking-Dream-main, source-references/R-VERIE-A-Waking-Dream-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "class-variance-authority": "^0.7.0",
  "clsx": "^2.1.1",
  "framer-motion": "^11.3.24",
  "lenis": "^1.1.14",
  "next": "^14.2.35",
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "tailwind-merge": "^2.5.2"
}
```

## Animation breakdown
1. Image scales to 1.07 over 1200ms; gradient strengthens and caption rises/fades over 500ms on group hover.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/images-media/fx-560dc8a41bff/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/images-media/fx-560dc8a41bff/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
export function Gallery() {
  return (
    <Section id="gallery" spacing="lg" containerSize="wide">
      <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <Reveal preset="fade-up">
            <Eyebrow>Chapter IV — The Gallery</Eyebrow>
          </Reveal>
          <Reveal preset="fade-up" delay={0.08}>
            <h2 className="mt-6 font-serif text-display-md font-light leading-tight text-balance">
              Stills from the{" "}
              <span className="italic text-gradient-gold">reverie</span>.
            </h2>
          </Reveal>
        </div>
        <Reveal preset="fade-up" delay={0.16}>
          <p className="max-w-xs text-pretty text-sm leading-relaxed text-foreground/60">
            A quiet archive of frames — each one a held breath between the light
            and the dark.
          </p>
        </Reveal>
      </div>

      {/* Masonry */}
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {tiles.map((tile, i) => (
          <Reveal
            key={tile.title}
            preset="fade-up"
            delay={(i % 3) * 0.06}
            className="mb-5 break-inside-avoid"
          >
            <figure className="group relative block overflow-hidden rounded-2xl border border-white/10 shadow-glass">
              <div className={cn("relative w-full", tile.aspect)}>
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                  className="object-cover transition-transform duration-[1200ms] ease-luxury group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />

                <figcaption className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between p-5 opacity-0 transition-all duration-500 ease-luxury group-hover:translate-y-0 group-hover:opacity-100">
                  <div>
                    <p className="font-serif text-xl text-foreground">
                      {tile.title}
                    </p>
                    <p className="mt-0.5 text-xs text-foreground/70">
                      {tile.caption}
                    </p>
                  </div>
                  <span className="text-[0.65rem] uppercase tracking-[0.2em] text-gold-light/80">
                    0{i + 1}
                  </span>
                </figcaption>
              </div>
            </figure>
          </Reveal>
        ))}
```

## Customization
- `delay={0.08`
- `delay={0.16`
- `delay={(i % 3) * 0.06`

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
[Use the reproduction skill](../skills/fx-560dc8a41bff/SKILL.md).
