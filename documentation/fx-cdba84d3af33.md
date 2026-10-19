# hero · mouse responsive environment

ID: fx-cdba84d3af33

## Visual preview
[Open the original live scene](/p/GoT-main/). Trigger: Scroll position / viewport progression. Target: .hero-cursor-glow. Status: computed state change observed.

## Description
Visual treatment for .hero-cursor-glow. const glowEl = hero.querySelector('.hero-cursor-glow') const content = hero.querySelector('.hero-content') const pointer = { x: 0, y: 0 } // normalized -0.5 .. 0.5 const eased = { x: 0, y: 0 } const glow = { x: 0.5, y: 0.62 } // the parallax only works while the hero itself is anywhere near let heroNear = false createRangeGate( { trigger: hero, start: 'top 130%', end: 'bottom -30%' }, near => { heroNear = near }, ) window.addEventListener('pointe

Record type: motion or transition. Category: Pointer & physics / Button and cursor effects.

## Original source and attribution
[GoT-main/src/hero/hero.js:112](../source-references/GoT-main/src/hero/hero.js) (through line 166). Original project metadata and licensing files are retained in source-references/GoT-main. No new license is granted for source, brands, fonts or media.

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
1. const eased = { x: 0, y: 0 }
2. { trigger: hero, start: 'top 130%', end: 'bottom -30%' },
3. eased.x += (pointer.x - eased.x) * k
4. eased.y += (pointer.y - eased.y) * k
5. setContent({ x: eased.x * -18, y: eased.y * -10 })
6. layerSetters[i]({ x: eased.x * -34 * (1 - l.depth * 0.7), y: eased.y * -18 * (1 - l.depth * 0.7) })
7. gsap.to(cta, {
8. duration: 0.5,
9. ease: 'power2.out',
10. gsap.to(cta, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.45)' })

Source conditions: []
Related files: ../core/scroll.js, ../core/quality.js, ../core/assets.js, ../config/site.config.js

## Reusable implementation
[Context player](../animations/pointer-physics/fx-cdba84d3af33/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-cdba84d3af33/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  // ---- mouse-responsive environment --------------------------------------
  if (!reducedMotion && !quality.coarse) {
    const glowEl = hero.querySelector('.hero-cursor-glow')
    const content = hero.querySelector('.hero-content')
    const pointer = { x: 0, y: 0 } // normalized -0.5 .. 0.5
    const eased = { x: 0, y: 0 }
    const glow = { x: 0.5, y: 0.62 }

    // the parallax only works while the hero itself is anywhere near
    let heroNear = false
    createRangeGate(
      { trigger: hero, start: 'top 130%', end: 'bottom -30%' },
      near => { heroNear = near },
    )

    window.addEventListener('pointermove', (e) => {
      pointer.x = e.clientX / innerWidth - 0.5
      pointer.y = e.clientY / innerHeight - 0.5
    }, { passive: true })

    const setContent = gsap.quickSetter(content, 'css')
    const setGlow = gsap.quickSetter(glowEl, 'css')
    const layerSetters = layers.map(l => gsap.quickSetter(l.el, 'css'))

    gsap.ticker.add((_t, deltaMs) => {
      if (!heroNear || !document.body.classList.contains('in-hero')) return
      const k = 1 - Math.pow(1 - 0.08, deltaMs / 16.7)
      eased.x += (pointer.x - eased.x) * k
      eased.y += (pointer.y - eased.y) * k
      glow.x += (pointer.x + 0.5 - glow.x) * k * 0.7
      glow.y += (pointer.y + 0.5 - glow.y) * k * 0.7

      setContent({ x: eased.x * -18, y: eased.y * -10 })
      setGlow({ x: (glow.x - 0.5) * innerWidth * 0.7, y: (glow.y - 0.5) * innerHeight * 0.7 })
      layers.forEach((l, i) => {
        layerSetters[i]({ x: eased.x * -34 * (1 - l.depth * 0.7), y: eased.y * -18 * (1 - l.depth * 0.7) })
      })
    })

    // magnetic CTA — a few pixels of attraction, nothing showy
    cta.addEventListener('pointermove', (e) => {
      const r = cta.getBoundingClientRect()
      gsap.to(cta, {
        x: (e.clientX - r.left - r.width / 2) * 0.18,
        y: (e.clientY - r.top - r.height / 2) * 0.3,
        duration: 0.5,
        ease: 'power2.out',
      })
    })
    cta.addEventListener('pointerleave', () => {
      gsap.to(cta, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.45)' })
    })
  }
}

```

## Customization
- `duration: 0.5`
- `ease: 'power2.out'`
- `duration: 0.9`
- `ease: 'elastic.out(1`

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
[Use the reproduction skill](../skills/fx-cdba84d3af33/SKILL.md).
