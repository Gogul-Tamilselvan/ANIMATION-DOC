---
name: fx-5a855c703aea
description: "Recreate Name Strip · Name Strip from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Name Strip · Name Strip

Use the [implementation guide](../../documentation/fx-5a855c703aea.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/name/NameStrip.tsx) around lines 50–203; the excerpt alone may depend on its surrounding state.

Trigger: Viewport intersection. 

- const identity = [site.displayWord, site.firstName, site.lastName].filter(Boolean).join(' ')
- {/* Black paper creases. The map is inverted and screened, so it
- className="pointer-events-none absolute inset-0 opacity-[0.17]"
- backgroundRepeat: 'repeat',
- className="pointer-events-none absolute inset-0 opacity-[0.08]"
- 'radial-gradient(130% 115% at 50% 0%, rgba(255,255,255,0.03), transparent 62%)',
- style={{ transform: 'rotate(-1.4deg)' }}
- <div className="marquee-track" style={{ ['--marquee-duration' as string]: CYCLE }}>
- {Array.from({ length: COPIES }, (_, i) => (
- top. So the lower sheet is masked over him with the same rip that
- maskImage: `${tearMask({ seed: BOTTOM_SEED, height: BAND, roughness: BOTTOM_ROUGH })}, linear-gradient(#000, #000)`,
- WebkitMaskImage: `${tearMask({ seed: BOTTOM_SEED, height: BAND, roughness: BOTTOM_ROUGH })}, linear-gradient(#000, #000)`,
- maskSize: `100% ${BAND_CSS}, 100% calc(100% - ${BAND_CSS})`,
- maskPosition: 'bottom, top',
- maskRepeat: 'no-repeat, no-repeat',
- WebkitMaskRepeat: 'no-repeat, no-repeat',
- initial={{ opacity: 0, y: 18, scale: 0.98 }}
- whileInView={{ opacity: 1, y: 0, scale: 1 }}
- transition={reduced ? { duration: 0 } : { duration: 1.1, delay: 0.1, ease: ease.paper }}
- style={{ background: 'radial-gradient(closest-side, rgba(0,0,0,0.55), transparent 74%)' }}

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/shapes-svg/fx-5a855c703aea/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
