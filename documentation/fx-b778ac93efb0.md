# hero Motion · Pointer Parallax Provider

ID: fx-b778ac93efb0

## Visual preview
[Open the original live scene](/p/mamitha-baiju-main/). Trigger: Pointer movement. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
hero Motion · Pointer Parallax Provider. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Pointer & physics / Button and cursor effects.

## Original source and attribution
[mamitha-baiju-main/src/lib/heroMotion.tsx:23](../source-references/mamitha-baiju-main/src/lib/heroMotion.tsx) (through line 44). Original project metadata and licensing files are retained in source-references/mamitha-baiju-main. No new license is granted for source, brands, fonts or media.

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
1. const x = useSpring(rawX, { stiffness: 42, damping: 22, mass: 0.7 })
2. const y = useSpring(rawY, { stiffness: 42, damping: 22, mass: 0.7 })

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/pointer-physics/fx-b778ac93efb0/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-b778ac93efb0/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
export function PointerParallaxProvider({ children }: { children: ReactNode }) {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 42, damping: 22, mass: 0.7 })
  const y = useSpring(rawY, { stiffness: 42, damping: 22, mass: 0.7 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || calm) return

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX / window.innerWidth - 0.5)
      rawY.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [rawX, rawY])

  return <PointerContext.Provider value={{ x, y }}>{children}</PointerContext.Provider>
}

```

## Customization
- `stiffness: 42`
- `damping: 22`
- `stiffness: 42`
- `damping: 22`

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
[Use the reproduction skill](../skills/fx-b778ac93efb0/SKILL.md).
