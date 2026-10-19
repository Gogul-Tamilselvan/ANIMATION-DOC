---
name: fx-3607e42cbb90
description: "Recreate Reusable navigation-menu — synchronized original component from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reusable navigation-menu — synchronized original component

Use the [implementation guide](../../documentation/fx-3607e42cbb90.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/components/ui/navigation-menu.tsx) around lines 1–169; the excerpt alone may depend on its surrounding state.

Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: `[data-slot="navigation-menu"]`.

- Radix navigation panels slide52 units from start/end and fade while leaving toward start/end; chevron rotates180deg over300ms. Viewport scales/changes size; optional viewport=false uses popup motion.
- Source utility: transition-[color,box-shadow]
- Source utility: hover:bg-accent
- Source utility: hover:text-accent-foreground
- Source utility: focus:bg-accent
- Source utility: focus:text-accent-foreground
- Source utility: focus-visible:ring-[3px]
- Source utility: focus-visible:ring-ring/50
- Source utility: focus-visible:outline-1
- Source utility: data-[state=open]:hover:bg-accent
- Source utility: data-[state=open]:focus:bg-accent
- Source utility: transition
- Source utility: duration-300
- Source utility: data-[motion=from-end]:slide-in-from-right-52
- Source utility: data-[motion=from-start]:slide-in-from-left-52
- Source utility: data-[motion=to-end]:slide-out-to-right-52
- Source utility: data-[motion=to-start]:slide-out-to-left-52
- Source utility: data-[motion^=from-]:animate-in
- Source utility: data-[motion^=from-]:fade-in
- Source utility: data-[motion^=to-]:animate-out
- Source utility: data-[motion^=to-]:fade-out
- Source utility: group-data-[viewport=false]/navigation-menu:duration-200
- Source utility: **:data-[slot=navigation-menu-link]:focus:ring-0
- Source utility: **:data-[slot=navigation-menu-link]:focus:outline-none
- Source utility: group-data-[viewport=false]/navigation-menu:data-[state=closed]:animate-out
- Source utility: group-data-[viewport=false]/navigation-menu:data-[state=closed]:fade-out-0
- Source utility: group-data-[viewport=false]/navigation-menu:data-[state=closed]:zoom-out-95
- Source utility: group-data-[viewport=false]/navigation-menu:data-[state=open]:animate-in
- Source utility: group-data-[viewport=false]/navigation-menu:data-[state=open]:fade-in-0
- Source utility: group-data-[viewport=false]/navigation-menu:data-[state=open]:zoom-in-95
- Source utility: data-[state=closed]:animate-out
- Source utility: data-[state=closed]:zoom-out-95
- Source utility: data-[state=open]:animate-in
- Source utility: data-[state=open]:zoom-in-90
- Source utility: transition-all
- Source utility: data-[active=true]:hover:bg-accent
- Source utility: data-[active=true]:focus:bg-accent
- Source utility: data-[state=hidden]:animate-out
- Source utility: data-[state=hidden]:fade-out
- Source utility: data-[state=visible]:animate-in
- Source utility: data-[state=visible]:fade-in

Keep the original React / Tailwind CSS / react / class-variance-authority / lucide-react / radix-ui implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-3607e42cbb90/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
