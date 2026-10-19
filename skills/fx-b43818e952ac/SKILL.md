---
name: fx-b43818e952ac
description: "Recreate #mobileMenu.is-open .mm-link,\n#mobileMenu.is-open .mm-rule,\n#mobileMenu.is-open .mm-lang,\n#mobileMenu.is-open .mm-ig interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# #mobileMenu.is-open .mm-link,
#mobileMenu.is-open .mm-rule,
#mobileMenu.is-open .mm-lang,
#mobileMenu.is-open .mm-ig interaction

Use the [implementation guide](../../documentation/fx-b43818e952ac.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/hero.css) around lines 723–731; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `#mobileMenu.is-open .mm-link,
#mobileMenu.is-open .mm-rule,
#mobileMenu.is-open .mm-lang,
#mobileMenu.is-open .mm-ig`.

- #mobileMenu.is-open .mm-link,
#mobileMenu.is-open .mm-rule,
#mobileMenu.is-open .mm-lang,
#mobileMenu.is-open .mm-ig { opacity: 1;
  transform: translateY(0); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-b43818e952ac/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
