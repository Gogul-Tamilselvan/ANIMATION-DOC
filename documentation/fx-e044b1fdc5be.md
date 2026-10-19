# Phone and hand rise with projected live UI

ID: fx-e044b1fdc5be

## Visual preview
[Open the original live scene](/p/Aivinci-main/). Trigger: Component mount or source timeline clock. Target: #products. Status: target found · motion unverified.

## Description
Phone rises yPercent16 over .7s, hand yPercent12 over .6s; projected live HTML screen draws its SVG data line, callout connector draws, right screenshots/table rows stagger into place.

Record type: motion / transition. Category: Visual treatments / Visual techniques.

## Original source and attribution
[Aivinci-main/src/sections/Products.tsx:14](../source-references/Aivinci-main/src/sections/Products.tsx) (through line 67). Original project metadata and licensing files are retained in source-references/Aivinci-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, GSAP, JavaScript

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
1. Phone rises yPercent16 over .7s, hand yPercent12 over .6s; projected live HTML screen draws its SVG data line, callout connector draws, right screenshots/table rows stagger into place.
2. beat(tl, q('[data-pr="canvas"]'), { at: [0, 350], dir: 'fade', ease: EASE.soft })
3. beat(tl, q('[data-pr="head"]'), { at: [150, 750], dir: 'left', amount: 0.5, stagger: 0.07 })
4. tl.fromTo(q('[data-ph="phone"]'), { yPercent: 16, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: EASE.cine }, 0.35)
5. tl.fromTo(q('[data-ph="hand"]'), { yPercent: 12, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: EASE.cine }, 0.55)
6. tl.fromTo(q('[data-zy-line]'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: EASE.inOut }, 0.9)
7. beat(tl, q('[data-pr="callout"]'), { at: [650, 1100], dir: 'top', amount: 0.8 })
8. tl.fromTo(q('[data-pr="connector"]'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.45, ease: EASE.inOut }, 0.7)
9. beat(tl, q('[data-pr="shot-1"]'), { at: [850, 1300], dir: 'right', amount: 1.1 })
10. beat(tl, q('[data-pr="shot-2"]'), { at: [1000, 1450], dir: 'right', amount: 1.1 })
11. beat(tl, q('[data-pr="shot-meta"]'), { at: [1050, 1450], dir: 'right', amount: 0.4, stagger: 0.05 })
12. beat(tl, q('[data-pr="row"]'), { at: [1150, 1550], dir: 'right', amount: 0.6, stagger: 0.09 })
13. tl.fromTo(q('[data-pr="hand"]'), { scale: 1.012 }, { scale: 1, duration: 0.4, ease: EASE.settle }, 1.5)
14. beat(tl, q('[data-pr="foot"]'), { at: [1500, 1900], dir: 'fade', stagger: 0.08, ease: EASE.soft })
15. tl.to(el, { y: -4, rotation: -0.25, duration: 4.2, ease: 'sine.inOut' })
16. tl.to(el, { y: 3, rotation: 0.2, duration: 4.2, ease: 'sine.inOut' })

Source conditions: []
Related files: src/sections/Products.module.css

## Reusable implementation
[Context player](../animations/visual-treatments/fx-e044b1fdc5be/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-e044b1fdc5be/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
export function Products() {
  const root = useRef<HTMLElement>(null)
  const float = useRef<HTMLDivElement>(null)
  const [slide, setSlide] = useState(0)
  const reduced = useReducedMotion()

  useSectionReveal(
    root,
    (tl, el) => {
      const q = (s: string) => el.querySelectorAll(s)
      // Product scene 0–350: dark canvas establishes, stable base before objects move
      beat(tl, q('[data-pr="canvas"]'), { at: [0, 350], dir: 'fade', ease: EASE.soft })
      beat(tl, q('[data-pr="head"]'), { at: [150, 750], dir: 'left', amount: 0.5, stagger: 0.07 })
      // Phone 350–1050: BOTTOM → TOP — the device rises into the hand
      tl.fromTo(q('[data-ph="phone"]'), { yPercent: 16, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: EASE.cine }, 0.35)
      // Hand 550–1150: BOTTOM → TOP — hand and phone feel physically connected
      tl.fromTo(q('[data-ph="hand"]'), { yPercent: 12, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: EASE.cine }, 0.55)
      tl.fromTo(q('[data-zy-line]'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: EASE.inOut }, 0.9)
      // Upper element 650–1100: TOP → BOTTOM, controlled descent
      beat(tl, q('[data-pr="callout"]'), { at: [650, 1100], dir: 'top', amount: 0.8 })
      tl.fromTo(q('[data-pr="connector"]'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.45, ease: EASE.inOut }, 0.7)
      // Screenshot 01 850–1300 / 02 1000–1450: RIGHT → LEFT, short stagger
      beat(tl, q('[data-pr="shot-1"]'), { at: [850, 1300], dir: 'right', amount: 1.1 })
      beat(tl, q('[data-pr="shot-2"]'), { at: [1000, 1450], dir: 'right', amount: 1.1 })
      beat(tl, q('[data-pr="shot-meta"]'), { at: [1050, 1450], dir: 'right', amount: 0.4, stagger: 0.05 })
      // Table / data 1150–1550: RIGHT → LEFT, one-by-one resolution
      beat(tl, q('[data-pr="row"]'), { at: [1150, 1550], dir: 'right', amount: 0.6, stagger: 0.09 })
      // Final product state 1500–1900: depth settle
      tl.fromTo(q('[data-pr="hand"]'), { scale: 1.012 }, { scale: 1, duration: 0.4, ease: EASE.settle }, 1.5)
      beat(tl, q('[data-pr="foot"]'), { at: [1500, 1900], dir: 'fade', stagger: 0.08, ease: EASE.soft })
      const hand = el.querySelector('[data-pr="handwriting"]')
      if (hand) handwritingBeat(tl, hand, [1550, 2100])
    },
    { start: 'top 62%' },
  )

  // very subtle idle float only (desktop, non-reduced), paused off-screen
  useEffect(() => {
    const el = float.current
    if (!el || reduced || isTouchDevice()) return
    const tl = gsap.timeline({ repeat: -1, yoyo: true, paused: true, delay: 1.9 })
    tl.to(el, { y: -4, rotation: -0.25, duration: 4.2, ease: 'sine.inOut' })
    tl.to(el, { y: 3, rotation: 0.2, duration: 4.2, ease: 'sine.inOut' })
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.play() : tl.pause()), { threshold: 0.2 })
    if (root.current) io.observe(root.current)
    return () => {
      io.disconnect()
      tl.kill()
    }
  }, [reduced])

  const p = c.product

  return (
```

## Customization
- `ease: EASE.soft `
- `stagger: 0.07 `
- `duration: 0.7`
- `ease: EASE.cine `
- `duration: 0.6`
- `ease: EASE.cine `
- `duration: 0.9`
- `ease: EASE.inOut `
- `duration: 0.45`
- `ease: EASE.inOut `
- `stagger: 0.05 `
- `stagger: 0.09 `
- `duration: 0.4`
- `ease: EASE.settle `
- `stagger: 0.08`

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
[Use the reproduction skill](../skills/fx-e044b1fdc5be/SKILL.md).
