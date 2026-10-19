---
name: fx-e3021390ad0e
description: "Recreate Email preview controls color transition from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# Email preview controls color transition

Use the [implementation guide](../../documentation/fx-e3021390ad0e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/email-preview.html) around lines 20–24; the excerpt alone may depend on its surrounding state.

Trigger: Hover. 

- button, a.btn { font:inherit; font-size:12px; letter-spacing:.12em; text-transform:uppercase;
- padding:11px 16px; min-height:46px; cursor:pointer; border:1px solid var(--gold);
- background:rgba(255,253,248,.8); color:var(--walnut); border-radius:3px; text-decoration:none;
- display:inline-flex; align-items:center; transition:background .3s, color .3s; }

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-e3021390ad0e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
