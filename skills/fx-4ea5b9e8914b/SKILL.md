---
name: fx-4ea5b9e8914b
description: "Recreate auth · reveal from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# auth · reveal

Use the [implementation guide](../../documentation/fx-4ea5b9e8914b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/auth.js) around lines 369–420; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- var tl = gsap.timeline({ defaults: { ease: 'luxOut' } });
- /* header settles first, the logo eases into place */
- tl.fromTo(hdr, { yPercent: -100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: 'luxIO' }, 0)
- .fromTo('#brandLogo', { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.8, transformOrigin: '50% 50%' }, 0.18)
- .fromTo('.auth-nav a, .auth-utils > *', { y: -8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.045 }, 0.28);
- /* hero photography rises from the bottom under a mask */
- tl.fromTo('.au-ed', { clipPath: 'inset(100% 0% 0% 0%)' },
- { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.35, ease: 'luxIO' }, 0.1)
- .fromTo(edImg, { scale: 1.12, yPercent: 4 }, { scale: 1, yPercent: 0, duration: 2.1, ease: 'power2.out' }, 0.1);
- tl.fromTo('.au-story', { clipPath: 'inset(0% 100% 0% 0%)' },
- { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: 'luxIO' }, 0.1);
- /* editorial type, staggered */
- if (edBits.length) tl.fromTo(edBits, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.11 }, 0.62);
- if (stBits.length) tl.fromTo(stBits, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.11 }, 0.6);
- if ($('.au-story-foot')) tl.fromTo('.au-story-foot', { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.15);
- tl.fromTo(card, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.5);
- .filter(function (n) { return n.offsetParent !== null || n.getClientRects().length; });
- if (seq.length) tl.fromTo(seq, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.055 }, 0.66);
- if (rail.length) tl.fromTo(rail, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9 }, 1.25);
- tl.to('.au-panel, .au-story', { '--au-orn': 1, duration: 1.1, ease: 'sine.out' }, 1.0);

Keep the original GSAP / ScrollTrigger / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-4ea5b9e8914b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
