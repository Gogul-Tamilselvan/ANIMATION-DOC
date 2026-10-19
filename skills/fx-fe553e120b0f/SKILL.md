---
name: fx-fe553e120b0f
description: "Recreate Animated Face · rig values from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Animated Face · rig values

Use the [implementation guide](../../documentation/fx-fe553e120b0f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/hero/AnimatedFace.tsx) around lines 178–365; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- const lidTransition = { duration: blink ? 0.075 : 0.22, ease: ease.ink }
- transform: 'translate(calc(var(--ex, 0) * 2.6px), calc(var(--ey, 0) * 1.7px))',
- transition: 'transform 120ms linear',
- const clip = `eye-clip-${side}`
- transition={lidTransition}
- style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
- <clipPath id={clip}>
- </clipPath>
- <g clipPath={`url(#${clip})`}>
- <motion.g animate={dart} transition={{ duration: 0.42, ease: ease.paper }}>
- initial={{ opacity: 0, scale: 1.06, y: 8, filter: 'blur(7px)' }}
- animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
- transition={reduced ? { duration: 0 } : { duration: 0.95, delay: cue.face, ease: ease.paper }}
- transform: 'translate3d(calc(var(--px, 0) * -6px), calc(var(--py, 0) * -4px), 0)',
- willChange: 'transform',
- transition={
- ? { duration: 0 }
- : { duration: 7.5, repeat: Infinity, ease: ease.breath, delay: cue.face }
- <g fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
- <path d={path.earInnerL} strokeWidth={1.8} />
- <path d={path.earInnerR} strokeWidth={1.8} />
- <g fill={PAPER} opacity={0.62}>
- transition={{ duration: 0.4, ease: ease.paper }}
- <g fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
- <path d={path.nostrilL} strokeWidth={1.8} />
- <path d={path.nostrilR} strokeWidth={1.8} />
- <g fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round">
- animate={{ opacity: smile ? 0 : 1 }}
- transition={{ duration: 0.26, ease: ease.soft }}
- initial={{ opacity: 0 }}
- animate={{ opacity: smile ? 1 : 0 }}
- transition={{ duration: 0.26, ease: ease.soft }}
- stroke={INK}
- strokeWidth={1.6}
- strokeLinecap="round"

Keep the original Framer Motion / Canvas 2D / SVG / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-fe553e120b0f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
