---
name: fx-23edddfe6b3d
description: "Recreate Header · Header from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Header · Header

Use the [implementation guide](../../documentation/fx-23edddfe6b3d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/Header.tsx) around lines 9–160; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const introGate = useTransform(journey, (s) => ramp(-0.28, -0.04, s))
- const gateEvents = useTransform(introGate, (o) => (o < 0.05 ? 'none' : 'auto'))
- style={{ opacity: introGate, pointerEvents: gateEvents }}
- className="label relative py-1 text-[0.7rem] text-[#2b2d31] transition-opacity duration-300 hover:opacity-55"
- transition={{ type: 'spring', stiffness: 380, damping: 32 }}
- className="label group hidden items-center gap-2 rounded-full bg-[#2b2d31] px-6 py-3 text-[0.66rem] text-white transition-colors duration-500 hover:bg-[#43464d] sm:inline-flex"
- className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
- strokeWidth={1.8}
- <Menu className="h-4 w-4" strokeWidth={1.6} />
- initial={{ opacity: 0 }}
- animate={{ opacity: 1 }}
- exit={{ opacity: 0 }}
- transition={{ duration: 0.35, ease: [0.16, 0.7, 0.22, 1] }}
- <X className="h-4 w-4" strokeWidth={1.6} />
- initial={{ opacity: 0, y: 18 }}
- animate={{ opacity: 1, y: 0 }}
- transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: [0.16, 0.7, 0.22, 1] }}
- initial={{ opacity: 0 }}
- animate={{ opacity: 1 }}
- transition={{ delay: 0.42, duration: 0.5 }}
- <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-23edddfe6b3d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
