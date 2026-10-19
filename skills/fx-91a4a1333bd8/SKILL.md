---
name: fx-91a4a1333bd8
description: "Recreate intro · Intro from Priya-main using the preserved source implementation. Use when this exact effect is requested."
---

# intro · Intro

Use the [implementation guide](../../documentation/fx-91a4a1333bd8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Priya-main/app/intro.tsx) around lines 16–68; the excerpt alone may depend on its surrounding state.

Trigger: Click / pointer input. 

- const animations: Animation[] = [];
- finish.current = () => { animations.forEach(a => a.finish()); cancelAnimationFrame(raf); clearTimeout(timer); done(); };
- const play = (el: Element | null, frames: Keyframe[], options: KeyframeAnimationOptions) => { if (el) animations.push(el.animate(frames, { fill: "both", ...options })); };
- // Later animations on the same element only fill forwards, so they never
- turn.current?.turn(ease(clamp((t - 950) / 1500)) * Math.PI * 2);
- play(disc.current, [{ transform: "translate(-50%,-50%) scale(0) rotate(-40deg)" }, { transform: "translate(-50%,-50%) scale(1) rotate(0)" }], { duration: 1100, delay: 150, easing: "cubic-bezier(.2,.9,.25,1.05)" });
- play(jar.current, [{ transform: "translate(-50%,-50%) translateY(70vh) rotate(-16deg) scale(.7)", opacity: 0 }, { opacity: 1, offset: .25 }, { transform: "translate(-50%,-50%) translateY(0) rotate(0) scale(1)", opacity: 1 }], { duration: 1250, delay: 200, easing: "cubic-bezier(.16,1,.3,1)" });
- play(jar.current, [{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 }, { transform: "translate(-50%,-50%) translateY(-6vh) scale(.35)", opacity: 0 }], { duration: 520, delay: 2550, easing: "cubic-bezier(.6,0,.4,1)", fill: "forwards" });
- play(disc.current, [{ transform: "translate(-50%,-50%) scale(1)" }, { transform: "translate(-50%,-50%) scale(0)" }], { duration: 620, delay: 2600, easing: "cubic-bezier(.7,0,.3,1)", fill: "forwards" });
- play(logo.current, [{ opacity: 0, transform: "translate(-50%,-50%) scale(.6)", filter: "blur(10px)" }, { opacity: 1, transform: "translate(-50%,-50%) scale(1)", filter: "blur(0)" }], { duration: 650, delay: 3150, easing: "cubic-bezier(.2,.9,.3,1.2)" });
- play(logo.current, [{ transform: "translate(-50%,-50%) scale(1)" }, { transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(${target.width / from.width})` }], { duration: 950, easing: "cubic-bezier(.75,0,.2,1)", fill: "forwards" });
- play(curtain.current, [{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }], { duration: 950, delay: 80, easing: "cubic-bezier(.75,0,.2,1)" });
- return () => { animations.forEach(a => a.cancel()); cancelAnimationFrame(raf); clearTimeout(timer); };

Keep the original Web Animations API / requestAnimationFrame / SVG / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-91a4a1333bd8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
