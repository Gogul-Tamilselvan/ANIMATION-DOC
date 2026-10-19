---
name: fx-53c999ebf29a
description: "Recreate Site Footer — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Site Footer — original sequence

Use the [implementation guide](../../documentation/fx-53c999ebf29a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/footer/SiteFooter.tsx) around lines 1–211; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- THE LAST PAGE Not a footer. The final sheet of the portfolio: the same paper, the same torn edges, the same ink — ending the way it began rather than handing the visitor off to a row of link columns and a copyright notice.  Four things carry it, in descending order of loudness:    the ask      LET'S CONNECT, at the scale of PORTFOLIO and HELLO, and it is                the button itself   the line     one sentence, warm, and then it stops   the drift    the identity moving behind everything at a third of the                poster's speed and 5.5% opacity — atmosphere that must lose                every argument with the ask   the sign-off the name in the same hand that writes on the photographs,                a red tick, and the page physically tears away  The tear at the bottom is the real ending: paper above, black below, and the black runs to the edge of the browser. There is nothing after it, which is the point.
- const DRIFT = '58s'
- const COPIES = 3
- transition: reduced ? { duration: 0 } : { duration: 0.95, delay: i * 0.14, ease: ease.paper },

Keep the original React / Framer Motion / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-53c999ebf29a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
