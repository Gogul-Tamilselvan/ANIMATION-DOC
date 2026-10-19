---
name: fx-4b715e8b5dc2
description: "Recreate Site Header — original sequence from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# Site Header — original sequence

Use the [implementation guide](../../documentation/fx-4b715e8b5dc2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/ui/SiteHeader.tsx) around lines 1–57; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- The website header + navigation. It doesn't exist during the Marvel intro — it slides in as the camera exits the portal into the Hero, keyed off the scroll-driven `signals.header`. It retires again as the horizontal timeline begins so the cinematic back-half (reel → finale) stays immersive; the footer carries the nav at the very end.
- const NAV = ["Overview", "Universe", "Heroes", "Trailers", "Tickets"];

Keep the original React / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-4b715e8b5dc2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
