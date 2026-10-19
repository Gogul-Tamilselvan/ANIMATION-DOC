---
name: fx-1482a3cbc2a3
description: "Recreate ending · the cinematic from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# ending · the cinematic

Use the [implementation guide](../../documentation/fx-1482a3cbc2a3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/ending/ending.js) around lines 89–177; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- tl.to(veil, { opacity: 0, duration: 1.1, ease: 'sine.out' }, 0.05)
- tl.fromTo(title,
- { opacity: 0, y: 46, letterSpacing: '0.5em', filter: 'blur(12px)' },
- { opacity: 1, y: 0, letterSpacing: '0.3em', filter: 'blur(0px)', duration: t.titleReveal, ease: 'power2.out' },
- tl.to(veil, { opacity: 1, duration: t.fadeToBlack, ease: 'sine.inOut' }, blackAt)
- tl.to(title, { opacity: 0, filter: 'blur(8px)', duration: t.fadeToBlack * 0.85, ease: 'sine.in' }, blackAt + 0.15)
- tl.to(dragonVideo, { opacity: 1, duration: 0.4, ease: 'power2.out' }, fireAt + 0.05)
- tl.to(dragonVideo, { opacity: 0, duration: t.settle, ease: 'sine.inOut' }, fireAt + t.fire)
- tl.to(blaze, { burst: 1, embers: 1, sparks: 1, smoke: 0.55, duration: 0.45, ease: 'power3.out' }, fireAt + 0.05)
- tl.to(flash, { opacity: 0.9, duration: 0.3, ease: 'power3.out' }, fireAt + 0.08)
- tl.to(flash, { opacity: 0.35, duration: 0.5, ease: 'sine.inOut' }, fireAt + 0.45)
- tl.to(flash, { opacity: 0.7, duration: 0.4, ease: 'sine.inOut' }, fireAt + 1.1)
- tl.to(flash, { opacity: 0, duration: t.settle, ease: 'sine.in' }, fireAt + t.fire - 0.4)
- tl.to(blaze, { burst: 0, embers: 0.25, sparks: 0, smoke: 0.15, duration: t.settle, ease: 'sine.inOut' }, fireAt + t.fire)
- tl.to(blaze, { embers: 0, smoke: 0, duration: t.finalFade, ease: 'sine.in' }, endAt)
- tl.to(fireCanvas, { opacity: 0, duration: t.finalFade, ease: 'sine.in' }, endAt)
- tl.to(backLink, { opacity: 0.75, pointerEvents: 'auto', duration: 1.6, ease: 'sine.out' }, endAt + t.finalFade + 1.1)
- if (hasDragon && dragonVideo.isConnected) { dragonVideo.pause(); gsap.set(dragonVideo, { opacity: 0 }) }
- gsap.set(veil, { opacity: 1 })
- gsap.set(title, { opacity: 0 })
- gsap.set(flash, { opacity: 0 })
- gsap.set(fireCanvas, { opacity: 1 })
- gsap.set(backLink, { opacity: 0, pointerEvents: 'none' })
- start: 'top 12%',
- start: 'top 96%',

Keep the original GSAP / ScrollTrigger / Canvas 2D implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-1482a3cbc2a3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
