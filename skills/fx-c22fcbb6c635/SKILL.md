---
name: fx-c22fcbb6c635
description: "Recreate Animated Face · blink from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Animated Face · blink

Use the [implementation guide](../../documentation/fx-c22fcbb6c635.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/hero/AnimatedFace.tsx) around lines 41–71; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- /* ---------------------------------------------------------------- blink */
  useEffect(() => {
    if (reduced) return
    const timers: ReturnType<typeof setTimeout>[] = []

    const shut = (then: () => void) => {
      setBlink(true)
      timers.push(
        setTimeout(() => {
          setBlink(false)
          timers.push(setTimeout(then, 130))
        }, 78),
      )
    }

    const schedule = () => {
      timers.push(
        setTimeout(
          () => {
            if (Math.random() < 0.22) shut(() => shut(schedule))
            else shut(schedule)
          },
          3200 + Math.random() * 4600,
        ),
      )
    }

  

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-c22fcbb6c635/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
