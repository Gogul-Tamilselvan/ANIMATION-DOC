---
name: fx-e942083ad72f
description: "Recreate Invitation complete cinematic interaction engine from a-small-idea-main using the preserved source implementation. Use when this exact effect is requested."
---

# Invitation complete cinematic interaction engine

Use the [implementation guide](../../documentation/fx-e942083ad72f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/a-small-idea-main/invitation.html) around lines 455–1690; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. Target: `#sAsk, #afterAmb, #loader, #meta, #askDates, #tWhen, #cursor, .cursor__dot, .cursor__ring, #cursorLabel, .wi, .plate__pan`.

- Original living-photograph story includes magnetic cursor, chapter rolling labels, hold-to-bloom opening, pinned directional film strip, per-photo shaders/particles and answer-origin takeover; the complete inline source is retained for exact reproduction.
- const CONFIG = {
- const AMB = {
- const SCENES = [
- const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
- const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
- const COARSE = matchMedia('(pointer: coarse)').matches;
- const MOTION = FINE && !RM;
- const M = { tx: 0, ty: 0, x: 0, y: 0, px: -999, py: -999, moved: false, touchAt: -1e9, inside: false };
- const D = (d) => (RM ? 0.01 : d);
- if (RM) { gsap.set(ws, { yPercent: 0, rotate: 0 }); gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }); return; }
- gsap.fromTo(ws, { yPercent: 118, rotate: 2.5 }, { yPercent: 0, rotate: 0, duration: o.d || 1.5, ease: 'expo.out', stagger: o.st ?? 0.06, delay: o.delay || 0, overwrite: true });
- if (RM) { gsap.to(el, { autoAlpha: 0, duration: 0.3 }); return; }
- gsap.to(ws, { yPercent: -118, duration: 0.7, ease: 'power3.in', stagger: 0.02, overwrite: true });
- show: () => gsap.fromTo(el, { autoAlpha: 0, y, filter: 'blur(6px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: D(o.d || 1.3), delay: o.delay || 0, ease: 'expo.out', overwrite: true, clearProps: 'filter' }),
- hide: () => gsap.to(el, { autoAlpha: 0, y: -y * 0.5, filter: 'blur(6px)', duration: D(0.55), ease: 'power2.in', overwrite: true }),
- const IMG = {
- const OVER = 1.08, ZB = 1.04;
- const PA = new Plate($('#sAsk .plate'), { f: .3, a: .5 });
- const PE = new Plate($('#after .plate'), { f: .555, a: .42, over: 1.25 });
- const FRAMES = [
- const LIFE = {
- swarm: [{ kind: 'ember', rate: 10, at: [0.58, 0.77], spread: 0.05 }, { kind: 'firefly', n: 7, area: [0.04, 0.5, 0.96, 0.97] }],
- const MAP_W = 72, MAP_H = 128, MAPS = {};
- const VERT = 'attribute vec2 p;varying vec2 vUv;void main(){vUv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
- const FRAG = `
- const U = {};
- const U = this.U;
- const GLOWS = {};
- const DENS = COARSE ? 0.7 : 1;
- const W = this.W, H = this.H, k = g.kind;
- const A = g.area;
- const A = g.area;
- const A = g.area;
- const P = this.ptr, r = this.win.getBoundingClientRect();
- const LIVES = [];

Keep the original GSAP / ScrollTrigger / WebGL / Canvas 2D / GLSL / Lenis / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-e942083ad72f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
