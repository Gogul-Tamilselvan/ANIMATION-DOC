---
name: fx-1e3ab2b6cfb1
description: "Recreate main · draw Paths from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# main · draw Paths

Use the [implementation guide](../../documentation/fx-1e3ab2b6cfb1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/main.js) around lines 1150–1338; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
- tl.to(paths, { strokeDashoffset: 0, duration: dur || 0.9, ease: 'power1.inOut', stagger: stag || 0 }, at);
- var tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 72%' }, defaults: { ease: 'luxOut' } });
- gsap.set([eyebrowTxt, h2, sub], { y: 24, opacity: 0 });
- tl.to(bg, { scale: 1, duration: 1.9, ease: 'power2.out' }, 0)
- .to(eyebrowTxt, { y: 0, opacity: 1, duration: 0.8 }, 0.15)
- .to(eyebrowBits, { scaleX: 1, duration: 0.9, ease: 'luxIO' }, 0.25)
- .to(h2, { y: 0, opacity: 1, duration: 0.9 }, 0.32)
- .to(sub, { y: 0, opacity: 1, duration: 0.9 }, 0.46);
- gsap.fromTo(bg, { yPercent: -2.2 }, {
- yPercent: 2.2, ease: 'none',
- scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.7 }
- gsap.set(card, { y: 54, opacity: 0, clipPath: 'inset(12% 0% 0% 0% round 16px)' });
- gsap.set(bits, { y: 18, opacity: 0 });
- tl.to(card, { y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)', duration: 1.2 }, at)
- .to($(':scope > img', card), { scale: 1, duration: 1.8, ease: 'power2.out' }, at + 0.05)
- .to(bits, { y: 0, opacity: 1, duration: 0.75, stagger: 0.1 }, at + 0.42);
- var tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 70%' }, defaults: { ease: 'luxOut' } });
- gsap.set(card, { y: 96, opacity: 0, scale: 1.02 });
- gsap.set(cap, { y: 20, opacity: 0 });
- tl.to(card, { y: 0, opacity: 1, scale: 1, duration: 1.3 }, at)
- .to($(':scope > img', card), { scale: 1, yPercent: 0, duration: 1.9, ease: 'power2.out' }, at + 0.05)
- .to(cap, { y: 0, opacity: 1, duration: 0.7, stagger: 0.09 }, at + 0.5);
- gsap.set(nav, { opacity: 0, y: 30 });
- tl.to(nav, { opacity: 1, y: 0, duration: 0.95 }, 1.25);
- tl.to(bg, { scale: 1, duration: 2.0, ease: 'power2.out' }, 0);
- gsap.fromTo(bg, { yPercent: -2.5 }, {
- yPercent: 2.5, ease: 'none',
- scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.7 }
- var tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 72%' }, defaults: { ease: 'luxOut' } });
- gsap.set(head, { y: 26, opacity: 0 });
- gsap.set(lede, { y: 24, opacity: 0 });
- gsap.set(panels, { y: 90, opacity: 0 });
- gsap.set(all, { y: 22, opacity: 0 });
- gsap.set(rails, { opacity: 0 });

Keep the original GSAP / ScrollTrigger / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-1e3ab2b6cfb1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
