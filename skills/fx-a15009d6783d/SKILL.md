---
name: fx-a15009d6783d
description: "Recreate Cinematic entrance: portrait develops, ENIGMA rises, header and rules assemble · run from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# Cinematic entrance: portrait develops, ENIGMA rises, header and rules assemble · run

Use the [implementation guide](../../documentation/fx-a15009d6783d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/hero.js) around lines 75–149; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- play(el('bg'), [{ opacity: 0 }, { opacity: 1 }],
- { delay: T.bg, duration: 1050, easing: E.atmos });
- { opacity: 0, transform: 'translate3d(0,16px,0)', easing: E.photo },
- { opacity: 1, transform: 'translate3d(0,-3px,0)', offset: 0.65, easing: E.settle },
- { opacity: 1, transform: 'translate3d(0,0,0)' }
- ], { delay: T.girl, duration: 1150 });
- var sharp = play(q('.girl__img--sharp'), [{ opacity: 0 }, { opacity: 1 }],
- { delay: T.girl, duration: 1100, easing: E.photo });
- { opacity: 0, transform: 'translate3d(0,110px,0)', easing: E.lift },
- { opacity: 1, transform: 'translate3d(0,2px,0)', offset: 0.83, easing: E.settle },
- { opacity: 1, transform: 'translate3d(0,0,0)' }
- ], { delay: T.title, duration: 900 });
- play(r, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }],
- { delay: T.rail + i * 90, duration: 620, easing: E.fine });
- play(q('.bts__rule'), [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
- { delay: T.bts + 120, duration: 560, easing: E.fine });
- play(q('.secnav__track'), [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }],
- { delay: T.secnav, duration: 700, easing: E.fine });
- { opacity: 0, transform: 'scale(.4)' },
- { opacity: 1, transform: 'scale(1)' }
- ], { delay: T.secnav + 320, duration: 420, easing: E.settle });
- var all = animations.filter(Boolean).map(function (a) {

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-a15009d6783d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
