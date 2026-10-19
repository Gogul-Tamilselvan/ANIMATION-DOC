---
name: fx-37f1edbc1f0a
description: "Recreate Studio Title · Studio Title from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Studio Title · Studio Title

Use the [implementation guide](../../documentation/fx-37f1edbc1f0a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/studio/StudioTitle.tsx) around lines 13–24; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- export default function StudioTitle({ text, variants }: { text: string; variants: Variants }) {
  return (
    <motion.h2
      className="display m-0 text-center text-ink"
      style={{ fontSize: 'clamp(1.75rem, 3.6vw, 4.5rem)', letterSpacing: '-0.035em' }}
      variants={variants}
    >
      {text}
    </motion.h2>
  )
}

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-37f1edbc1f0a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
