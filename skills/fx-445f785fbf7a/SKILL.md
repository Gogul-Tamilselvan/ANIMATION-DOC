---
name: fx-445f785fbf7a
description: "Recreate .note-tabs button interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .note-tabs button interaction

Use the [implementation guide](../../documentation/fx-445f785fbf7a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/globals.css) around lines 791–805; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.note-tabs button`.

- .note-tabs button { flex: 1;
  padding: 18px 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 9px;
  font-size: 12px;
  color: var(--muted);
  border-bottom: 2px solid transparent;
  transition:
    color 0.25s,
    border-color 0.25s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-445f785fbf7a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
