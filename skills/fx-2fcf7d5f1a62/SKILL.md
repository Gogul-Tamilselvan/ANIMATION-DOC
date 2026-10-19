---
name: fx-2fcf7d5f1a62
description: "Recreate explore · explore from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# explore · explore

Use the [implementation guide](../../documentation/fx-2fcf7d5f1a62.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/explore.html) around lines 1–208; the excerpt alone may depend on its surrounding state.

Trigger: Pointer hover. 

- <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='29' fill='%230f1d15'/%3E%3Ccircle cx='32' cy='32' r='24' fill='none' stroke='%23c9a35f' stroke-width='2'/%3E%3Ctext x='32' y='42' font-family='Georgia,serif' font-size='28' fill='%23e8c87a' text-anchor='middle'%3EM%3C/text%3E%3C/svg%3E">
- .xp-ph-h span { font-size: 11px; letter-spacing: .22em; text-transform: uppercase; color: var(--s-gold); }
- .xp-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(258px,1fr)); gap: clamp(14px,1.6vw,26px); }
- transition: border-color .4s var(--ease), box-shadow .4s var(--ease), transform .4s var(--ease);
- .xp-card:hover { border-color: var(--s-gold); box-shadow: 0 16px 38px rgba(45,34,20,.15); }
- .xp-shot img { width: 100%; height: 100%; object-fit: cover; transition: transform 1s var(--ease); }
- .xp-card:hover .xp-shot img { transform: scale(1.05); }
- background: linear-gradient(160deg,#1B2E20,var(--s-forest)); }
- .xp-shot.is-flat svg { width: 46px; height: 46px; fill: none; stroke: var(--s-gold); stroke-width: 1.1; stroke-linecap: round; stroke-linejoin: round; }
- font-size: 10px; letter-spacing: .16em; text-transform: uppercase;
- font-size: 11px; letter-spacing: .18em; text-transform: uppercase; color: var(--s-gold); }
- .xp-go svg { width: 22px; fill: none; stroke: currentColor; stroke-width: 1.3; stroke-linecap: round; stroke-linejoin: round; transition: transform .4s var(--ease); }
- .xp-card:hover .xp-go svg { transform: translateX(4px); }

Keep the original GSAP / ScrollTrigger / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-2fcf7d5f1a62/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
