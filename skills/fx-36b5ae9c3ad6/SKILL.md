---
name: fx-36b5ae9c3ad6
description: "Recreate Reusable sidebar — synchronized original component from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reusable sidebar — synchronized original component

Use the [implementation guide](../../documentation/fx-36b5ae9c3ad6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/components/ui/sidebar.tsx) around lines 1–724; the excerpt alone may depend on its surrounding state.

Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: `[data-slot="sidebar-wrapper"]`.

- Provider owns expanded/collapsed desktop and mobile sheet states, keyboard shortcut and cookie persistence. Desktop width/left/right animate200ms linearly; offcanvas/icon modes and left/right sides differ. Menu action opacity/reveal and inset variants accompany collapse.
- Source utility: transition-[width]
- Source utility: duration-200
- Source utility: ease-linear
- Source utility: transition-[left,right,width]
- Source utility: transition-all
- Source utility: hover:after:bg-sidebar-border
- Source utility: hover:group-data-[collapsible=offcanvas]:bg-sidebar
- Source utility: transition-[margin,opacity]
- Source utility: focus-visible:ring-2
- Source utility: transition-transform
- Source utility: hover:bg-sidebar-accent
- Source utility: hover:text-sidebar-accent-foreground
- Source utility: transition-[width,height,padding]
- Source utility: active:bg-sidebar-accent
- Source utility: active:text-sidebar-accent-foreground
- Source utility: data-[state=open]:hover:bg-sidebar-accent
- Source utility: data-[state=open]:hover:text-sidebar-accent-foreground
- Source utility: hover:shadow-[0_0_0_1px_var(--sidebar-accent)]

Keep the original React / Tailwind CSS / react / class-variance-authority / lucide-react / radix-ui implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-36b5ae9c3ad6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
