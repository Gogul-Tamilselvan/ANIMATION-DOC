---
name: fx-e5995b20cbbe
description: "Recreate scenes · kinds Scene from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# scenes · kinds Scene

Use the [implementation guide](../../documentation/fx-e5995b20cbbe.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/scenes.js) around lines 243–285; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const homes = stays.filter(stay => categoryOf(stay) === kind);
- $(`.filters [data-filter="${button.dataset.showKind}"]`)?.click();
- smooth.to(results.getBoundingClientRect().top + scrollY - 90);
- const open = ease(segment(p, .12, .5));
- const a = lerp(47, 0, open), b = lerp(53, 100, open), c = lerp(51, 100, open), d = lerp(45, 0, open);
- photo.style.clipPath = `polygon(${a}% 0, ${b}% 0, ${c}% 100%, ${d}% 100%)`;
- photo.style.transform = `translate3d(0, ${((.5 - p) * 80).toFixed(1)}px, 0)`;
- const shown = easeOut(segment(p, .2 + i * .035, .34 + i * .035));
- letter.style.opacity = (.12 + shown * .88).toFixed(3);
- letter.style.transform = `translate3d(0, ${((1 - shown) * 40).toFixed(1)}px, 0)`;
- meta.style.transform = `translate3d(0, ${((.5 - p) * 140).toFixed(1)}px, 0)`;

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-e5995b20cbbe/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
