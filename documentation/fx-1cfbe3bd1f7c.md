# Lightbox · Lightbox

ID: fx-1cfbe3bd1f7c

## Visual preview
[Open the original live scene](/p/Project1-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Lightbox · Lightbox. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[Project1-main/src/components/studio/Lightbox.tsx:27](../source-references/Project1-main/src/components/studio/Lightbox.tsx) (through line 103). Original project metadata and licensing files are retained in source-references/Project1-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
Framer Motion, WebGL / Three.js, SVG, React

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
1. initial={{ opacity: 0 }}
2. animate={{ opacity: 1 }}
3. exit={{ opacity: 0 }}
4. transition={reduced ? { duration: 0 } : { duration: 0.4, ease: ease.soft }}
5. initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
6. animate={{ opacity: 1, scale: 1, y: 0 }}
7. exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.985, y: 6 }}
8. transition={reduced ? { duration: 0 } : { duration: 0.5, ease: ease.paper }}
9. className="on-noir absolute right-[4vw] top-[4vw] flex h-10 w-10 items-center justify-center text-white/70 transition-colors duration-200 hover:text-white"
10. <path d="M1 1 L13 13 M13 1 L1 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />

Source conditions: []
Related files: @/lib/motion, @/lib/hooks, ./PolaroidImage, ./PolaroidCaption, ./PolaroidCard

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-1cfbe3bd1f7c/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-1cfbe3bd1f7c/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
export default function Lightbox({ items, open, onClose }: Props) {
  const reduced = usePrefersReducedMotion()
  const closeRef = useRef<HTMLButtonElement>(null)
  const opener = useRef<Element | null>(null)
  const item = open === null ? null : items[open]

  useEffect(() => {
    if (open === null) return
    opener.current = document.activeElement
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
      ;(opener.current as HTMLElement | null)?.focus?.()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-[6vw]"
          role="dialog"
          aria-modal="true"
          aria-label="Photograph"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={reduced ? { duration: 0 } : { duration: 0.4, ease: ease.soft }}
          onClick={onClose}
        >
          <div className="absolute inset-0" style={{ background: 'rgba(24, 22, 17, 0.82)' }} />

          <motion.div
            className="relative w-[min(86vw,30rem)]"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.985, y: 6 }}
            transition={reduced ? { duration: 0 } : { duration: 0.5, ease: ease.paper }}
            onClick={(e) => e.stopPropagation()}
          >
            <figure className="polaroid-card m-0" style={{ ['--rot' as string]: '0deg' }}>
              <PolaroidImage
                src={item.src}
                alt={`Studio photograph ${(open ?? 0) + 1}`}
                index={open ?? 0}
                objectPosition={item.objectPosition}
              />
              <PolaroidCaption quote={item.quote} author={item.author} skew={item.skew} indent={item.indent} />
            </figure>
          </motion.div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="on-noir absolute right-[4vw] top-[4vw] flex h-10 w-10 items-center justify-center text-white/70 transition-colors duration-200 hover:text-white"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M1 1 L13 13 M13 1 L1 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

```

## Customization
- `duration: 0 `
- `duration: 0.4`
- `ease: ease.soft `
- `duration: 0 `
- `duration: 0.5`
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
[Use the reproduction skill](../skills/fx-1cfbe3bd1f7c/SKILL.md).
