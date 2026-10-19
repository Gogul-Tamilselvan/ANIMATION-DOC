# Selectable physical glass material system

ID: fx-305c1f55bbbd

## Visual preview
[Open the original live scene](/p/Aivinci-main/). Trigger: Pointer interaction; see the original event handlers. Target: #product-system. Status: target animation API observed.

## Description
Four thick CSS 3D glass cards rise with stagger, a robot arm resolves from depth; selecting tones changes the material tint. Pointer tilts grid 1.6 degrees and moves its light; object idles -6/4px.

Record type: motion / transition. Category: Pointer & physics / Cursor & pointer.

## Original source and attribution
[Aivinci-main/src/sections/ProductSystem.tsx:60](../source-references/Aivinci-main/src/sections/ProductSystem.tsx) (through line 134). Original project metadata and licensing files are retained in source-references/Aivinci-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, GSAP, requestAnimationFrame, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Aivinci-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Aivinci-main, source-references/Aivinci-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "@gsap/react": "^2.1.2",
  "gsap": "^3.15.0",
  "react": "^19.2.8",
  "react-dom": "^19.2.8"
}
```

## Animation breakdown
1. Four thick CSS 3D glass cards rise with stagger, a robot arm resolves from depth; selecting tones changes the material tint. Pointer tilts grid 1.6 degrees and moves its light; object idles -6/4px.
2. beat(tl, q('[data-ps="cell"]'), { at: [0, 350], dir: 'fade', stagger: 0.02, ease: EASE.soft })
3. beat(tl, q('[data-ps="title"]'), { at: [200, 800], dir: 'depth', amount: 0.4, stagger: 0.07, ease: EASE.settle })
4. beat(tl, q('[data-ps="card"]'), { at: [300, 1000], dir: 'bottom', amount: 1.6, stagger: 0.1, ease: EASE.cine })
5. beat(tl, q('[data-ps="object"]'), { at: [600, 1250], dir: 'depth', amount: 1.6, from: { y: 30 }, to: { y: 0 }, ease: EASE.settle })
6. beat(tl, q('[data-ps="object-shadow"]'), { at: [900, 1350], dir: 'fade', ease: EASE.soft })
7. beat(tl, q('[data-ps="content"]'), { at: [800, 1350], dir: 'depth', amount: 0.5, stagger: 0.06, ease: EASE.settle })
8. beat(tl, q('[data-ps="text"]'), { at: [850, 1400], dir: 'fade', stagger: 0.06, ease: EASE.soft })
9. beat(tl, q('[data-ps="foot"]'), { at: [1200, 1600], dir: 'fade', stagger: 0.06, ease: EASE.soft })
10. tl.to(el, { y: -6, rotation: -0.4, duration: 4.5, ease: 'sine.inOut' })
11. tl.to(el, { y: 4, rotation: 0.35, duration: 4.5, ease: 'sine.inOut' })

Source conditions: []
Related files: src/sections/ProductSystem.module.css

## Reusable implementation
[Context player](../animations/pointer-physics/fx-305c1f55bbbd/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-305c1f55bbbd/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
export function ProductSystem() {
  const root = useRef<HTMLElement>(null)
  const object = useRef<HTMLDivElement>(null)
  const grid = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState<number>(-1)
  const reduced = useReducedMotion()
  // low-amplitude parallax/tilt on desktop: the glass edges catch light as the pointer moves
  usePointerTilt(grid, { maxTilt: 1.6, maxShift: 0, perspective: 2400 })

  useSectionReveal(
    root,
    (tl, el) => {
      const q = (s: string) => el.querySelectorAll(s)
      // Grid / frame 0–350: structural grid establishes, no layout shift
      beat(tl, q('[data-ps="cell"]'), { at: [0, 350], dir: 'fade', stagger: 0.02, ease: EASE.soft })
      beat(tl, q('[data-ps="title"]'), { at: [200, 800], dir: 'depth', amount: 0.4, stagger: 0.07, ease: EASE.settle })
      // Cards 300–1100: every card rises BOTTOM → TOP into its final position (blue, violet,
      // white, lime — one after the other, fast, smooth, no bounce)
      beat(tl, q('[data-ps="card"]'), { at: [300, 1000], dir: 'bottom', amount: 1.6, stagger: 0.1, ease: EASE.cine })
      // Central 3D object 600–1250: DEPTH → FOREGROUND, physical material and lighting
      beat(tl, q('[data-ps="object"]'), { at: [600, 1250], dir: 'depth', amount: 1.6, from: { y: 30 }, to: { y: 0 }, ease: EASE.settle })
      beat(tl, q('[data-ps="object-shadow"]'), { at: [900, 1350], dir: 'fade', ease: EASE.soft })
      // Internal card content 800–1350: depth → final plane, after the frames
      beat(tl, q('[data-ps="content"]'), { at: [800, 1350], dir: 'depth', amount: 0.5, stagger: 0.06, ease: EASE.settle })
      beat(tl, q('[data-ps="text"]'), { at: [850, 1400], dir: 'fade', stagger: 0.06, ease: EASE.soft })
      beat(tl, q('[data-ps="foot"]'), { at: [1200, 1600], dir: 'fade', stagger: 0.06, ease: EASE.soft })
    },
    { start: 'top 62%' },
  )

  // Idle 3D 1350 ms+: micro float — never an obvious continuous spin; paused off-screen
  useEffect(() => {
    const el = object.current
    if (!el || reduced || isTouchDevice()) return
    const tl = gsap.timeline({ repeat: -1, yoyo: true, paused: true, delay: 1.35 })
    tl.to(el, { y: -6, rotation: -0.4, duration: 4.5, ease: 'sine.inOut' })
    tl.to(el, { y: 4, rotation: 0.35, duration: 4.5, ease: 'sine.inOut' })
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.play() : tl.pause()), { threshold: 0.2 })
    if (root.current) io.observe(root.current)
    return () => {
      io.disconnect()
      tl.kill()
    }
  }, [reduced])

  // pointer light on the material (desktop) — the highlight follows the cursor across the object
  useEffect(() => {
    const el = root.current
    if (!el || reduced || isTouchDevice()) return
    let raf = 0
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const x = ((e.clientX - r.left) / r.width) * 100
      const y = ((e.clientY - r.top) / r.height) * 100
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0
          el.style.setProperty('--lx', `${x}%`)
          el.style.setProperty('--ly', `${y}%`)
        })
    }
    el.addEventListener('pointermove', onMove)
    return () => {
      el.removeEventListener('pointermove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [reduced])

  const cards = c.cards
  const sel = selected >= 0 ? cards[selected] : null
  const select = (i: number) => setSelected((s) => (s === i ? -1 : i))

  return (
    <section
      ref={root}
```

## Customization
- `stagger: 0.02`
- `ease: EASE.soft `
- `stagger: 0.07`
- `ease: EASE.settle `
- `stagger: 0.1`
- `ease: EASE.cine `
- `ease: EASE.settle `
- `ease: EASE.soft `
- `stagger: 0.06`
- `ease: EASE.settle `
- `stagger: 0.06`
- `ease: EASE.soft `
- `stagger: 0.06`
- `ease: EASE.soft `
- `delay: 1.35 `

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
[Use the reproduction skill](../skills/fx-305c1f55bbbd/SKILL.md).
