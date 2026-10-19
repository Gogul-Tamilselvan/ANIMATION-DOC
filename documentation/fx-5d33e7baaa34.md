# hero · reveal choreography

ID: fx-5d33e7baaa34

## Visual preview
[Open the original live scene](/p/GoT-main/). Trigger: Scroll position / viewport progression. Target: .hero-rule. Status: computed state change observed.

## Description
Visual treatment for .hero-rule. gsap.set(lines, { opacity: 1 }) gsap.set(nav, { opacity: 1 }) gsap.set(hero.querySelector('.hero-rule'), { scaleX: 1 }) } else { gsap.set(nav, { yPercent: -110, opacity: 0 }) const reveal = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' }, }) reveal .to(nav, { yPercent: 0, opacity: 1, duration: 1.1, ease: 'power2.out' }, 0.15) .fromTo(kicker, { opacity: 0, y: 26, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', durati

Record type: motion or transition. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[GoT-main/src/hero/hero.js:75](../source-references/GoT-main/src/hero/hero.js) (through line 111). Original project metadata and licensing files are retained in source-references/GoT-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, ScrollTrigger

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GoT-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GoT-main, source-references/GoT-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "@fontsource/cinzel": "^5.2.5",
  "@fontsource/cormorant-garamond": "^5.2.5",
  "gsap": "^3.13.0",
  "lenis": "^1.3.8"
}
```

## Animation breakdown
1. gsap.set(lines, { opacity: 1 })
2. gsap.set(nav, { opacity: 1 })
3. gsap.set(nav, { yPercent: -110, opacity: 0 })
4. defaults: { ease: 'power3.out' },
5. .to(nav, { yPercent: 0, opacity: 1, duration: 1.1, ease: 'power2.out' }, 0.15)
6. .fromTo(kicker, { opacity: 0, y: 26, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.0 }, 0.1)
7. .fromTo(heading, { opacity: 0, y: 42, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.35 }, 0.28)
8. .fromTo(subtitle, { opacity: 0, y: 30, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.1 }, 0.52)
9. .fromTo(cta, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.9 }, 0.74)
10. .fromTo(hero.querySelector('.hero-rule'), { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0.5)
11. start: 'top 62%',
12. gsap.fromTo(hero.querySelector('.hero-content'),
13. ease: 'none',
14. scrollTrigger: { trigger: hero, start: 'top bottom', end: 'top top', scrub: true },

Source conditions: []
Related files: ../core/scroll.js, ../core/quality.js, ../core/assets.js, ../config/site.config.js

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-5d33e7baaa34/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-5d33e7baaa34/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  // ---- reveal choreography ------------------------------------------------
  const lines = [kicker, heading, subtitle, cta]
  if (reducedMotion) {
    gsap.set(lines, { opacity: 1 })
    gsap.set(nav, { opacity: 1 })
    gsap.set(hero.querySelector('.hero-rule'), { scaleX: 1 })
  } else {
    gsap.set(nav, { yPercent: -110, opacity: 0 })
    const reveal = gsap.timeline({
      paused: true,
      defaults: { ease: 'power3.out' },
    })
    reveal
      .to(nav, { yPercent: 0, opacity: 1, duration: 1.1, ease: 'power2.out' }, 0.15)
      .fromTo(kicker, { opacity: 0, y: 26, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.0 }, 0.1)
      .fromTo(heading, { opacity: 0, y: 42, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.35 }, 0.28)
      .fromTo(subtitle, { opacity: 0, y: 30, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.1 }, 0.52)
      .fromTo(cta, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.9 }, 0.74)
      .fromTo(hero.querySelector('.hero-rule'), { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0.5)

    ScrollTrigger.create({
      trigger: hero,
      start: 'top 62%',
      onEnter: () => reveal.play(),
      onLeaveBack: () => reveal.reverse(),
    })

    // gentle scroll parallax on the content as the hero settles into place
    gsap.fromTo(hero.querySelector('.hero-content'),
      { y: '9vh' },
      {
        y: '0vh',
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top bottom', end: 'top top', scrub: true },
      })
  }

```

## Customization
- `ease: 'power3.out' `
- `duration: 1.1`
- `ease: 'power2.out' `
- `duration: 1.0 `
- `duration: 1.35 `
- `duration: 1.1 `
- `duration: 0.9 `
- `duration: 1.4`
- `ease: 'power2.inOut' `
- `ease: 'none'`
- `scrub: true `

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: [{"test":"Reduced-motion insertBefore exception source diagnosis","status":"blocked-source","errors":[{"message":"Failed to execute 'insertBefore' on 'Node': The node before which the new node is to be inserted is not a child of this node.","stack":"NotFoundError: Failed to execute 'insertBefore' on 'Node': The node before which the new node is to be inserted is not a child of this node.\n    at buildJon (http://127.0.0.1:4173/p/GoT-main/_build/module-index.html-0.js:9250:17)\n    at http://127.0.0.1:4173/p/GoT-main/_build/module-index.html-0.js:10357:11"}],"evidence":{"jonVeilParent":"jon-viewport","jonShakeChildren":["","jon-cold","jon-flash",""],"worldVeilParent":"world-viewport","danyVeilParent":"dany-viewport"}}]

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-5d33e7baaa34/SKILL.md).
