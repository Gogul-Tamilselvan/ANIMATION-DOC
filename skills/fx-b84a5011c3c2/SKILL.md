---
name: fx-b84a5011c3c2
description: "Recreate Animated Face · occasional smile from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Animated Face · occasional smile

Use the [implementation guide](../../documentation/fx-b84a5011c3c2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/hero/AnimatedFace.tsx) around lines 101–124; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- /* ---------------------------------------------------- occasional smile */
  useEffect(() => {
    if (reduced) return
    const timers: ReturnType<typeof setTimeout>[] = []
    const schedule = () => {
      timers.push(
        setTimeout(
          () => {
            setSmile(true)
            timers.push(
              setTimeout(() => {
                setSmile(false)
                schedule()
              }, 2100),
            )
          },
          15000 + Math.random() * 14000,
        ),
      )
    }
    schedule()
    return () => timers.forEach(clearTimeout)
  }, [reduced])

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-b84a5011c3c2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
