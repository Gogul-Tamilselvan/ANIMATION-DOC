---
name: fx-82c99ecc1b05
description: "Recreate Reusable message-scroller — synchronized original component from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reusable message-scroller — synchronized original component

Use the [implementation guide](../../documentation/fx-82c99ecc1b05.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/components/ui/message-scroller.tsx) around lines 1–131; the excerpt alone may depend on its surrounding state.

Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: `[data-slot="message-scroller"]`.

- Scroll-adjacent jump controls transition translate/scale/opacity in200ms active or400ms inactive with distinct cubic-bezier eases. Start/end controls travel in opposite directions and click moves scroll position.
- Source utility: transition-[translate,scale,opacity]
- Source utility: duration-200
- Source utility: hover:bg-muted
- Source utility: hover:text-foreground
- Source utility: data-[active=false]:duration-400
- Source utility: data-[active=false]:ease-[cubic-bezier(0.7,0,0.84,0)]
- Source utility: data-[active=true]:ease-[cubic-bezier(0.23,1,0.32,1)]

Keep the original React / Tailwind CSS / react / @shadcn/react/message-scroller / lucide-react implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-82c99ecc1b05/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
