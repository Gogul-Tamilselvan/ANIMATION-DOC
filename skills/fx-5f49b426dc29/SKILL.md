---
name: fx-5f49b426dc29
description: "Recreate Animated Face · eye dart from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Animated Face · eye dart

Use the [implementation guide](../../documentation/fx-5f49b426dc29.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/hero/AnimatedFace.tsx) around lines 72–100; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- /* ------------------------------------------------------------- eye dart */
  useEffect(() => {
    if (reduced) return
    const timers: ReturnType<typeof setTimeout>[] = []

    const schedule = () => {
      timers.push(
        setTimeout(
          () => {
            setDart({ x: (Math.random() - 0.5) * 4.4, y: (Math.random() - 0.5) * 2 })
            timers.push(
              setTimeout(
                () => {
                  setDart({ x: 0, y: 0 })
                  schedule()
                },
                700 + Math.random() * 1200,
              ),
            )
          },
          2600 + Math.random() * 4200,
        )

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-5f49b426dc29/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
