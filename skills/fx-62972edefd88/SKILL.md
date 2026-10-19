---
name: fx-62972edefd88
description: "Recreate hero Motion · use Breakpoint from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# hero Motion · use Breakpoint

Use the [implementation guide](../../documentation/fx-62972edefd88.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/lib/heroMotion.tsx) around lines 133–155; the excerpt alone may depend on its surrounding state.

Trigger: Pointer movement. 

- export function useBreakpoint(): Breakpoint {
  const [bp, setBp] = useState<Breakpoint>(read)

  useEffect(() => {
    let frame = 0
    const onResize = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setBp(read()))
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(frame)
    }
  }, [])

  return bp
}

/** Reference-artboard px → fluid vw, clamped so it stops growing on 4K panels. */
export const fluid = (px: number, boost = 1) =>
  `min(${((px / 1536) * 100 * boost).toFixed(3)}vw, ${Math.round(px * boos

Keep the original Framer Motion / requestAnimationFrame / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-62972edefd88/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
