# epilogue · the reveal

ID: fx-ec76ccae07cc

## Visual preview
[Open the original live scene](/p/GoT-main/). Trigger: Scroll position / viewport progression. Target: .epilogue-rule. Status: target found · motion unverified.

## Description
Visual treatment for .epilogue-rule. gsap.set([heading, line, bar], { opacity: 1 }) return } const reveal = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } }) reveal .fromTo(heading, { opacity: 0, y: 30, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.5 }, 0.2) .fromTo(line, { opacity: 0, y: 20, filter: 'blur(6px)' }, { opacity: 0.85, y: 0, filter: 'blur(0px)', duration: 1.2 }, 0.55) .fromTo(section.querySelector('.epilogue-rule'), { scale

Record type: motion or transition. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[GoT-main/src/epilogue/epilogue.js:81](../source-references/GoT-main/src/epilogue/epilogue.js) (through line 104). Original project metadata and licensing files are retained in source-references/GoT-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, ScrollTrigger, SVG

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
1. gsap.set([heading, line, bar], { opacity: 1 })
2. const reveal = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
3. .fromTo(heading, { opacity: 0, y: 30, filter: 'blur(10px)' },
4. { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.5 }, 0.2)
5. .fromTo(line, { opacity: 0, y: 20, filter: 'blur(6px)' },
6. { opacity: 0.85, y: 0, filter: 'blur(0px)', duration: 1.2 }, 0.55)
7. .fromTo(section.querySelector('.epilogue-rule'), { scaleX: 0 },
8. { scaleX: 1, duration: 1.5, ease: 'power2.inOut' }, 0.5)
9. .fromTo(bar, { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'sine.out' }, 1.0)
10. start: 'top 68%',

Source conditions: []
Related files: ../core/scroll.js, ../core/quality.js, ../core/assets.js, ../config/site.config.js

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-ec76ccae07cc/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-ec76ccae07cc/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  // ---- the reveal ----------------------------------------------------------
  if (reducedMotion) {
    gsap.set([heading, line, bar], { opacity: 1 })
    return
  }

  const reveal = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
  reveal
    .fromTo(heading, { opacity: 0, y: 30, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.5 }, 0.2)
    .fromTo(line, { opacity: 0, y: 20, filter: 'blur(6px)' },
      { opacity: 0.85, y: 0, filter: 'blur(0px)', duration: 1.2 }, 0.55)
    .fromTo(section.querySelector('.epilogue-rule'), { scaleX: 0 },
      { scaleX: 1, duration: 1.5, ease: 'power2.inOut' }, 0.5)
    .fromTo(bar, { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'sine.out' }, 1.0)

  ScrollTrigger.create({
    trigger: section,
    start: 'top 68%',
    onEnter: () => reveal.play(),
    onLeaveBack: () => reveal.reverse(),
  })
}

```

## Customization
- `ease: 'power3.out' `
- `duration: 1.5 `
- `duration: 1.2 `
- `duration: 1.5`
- `ease: 'power2.inOut' `
- `duration: 1.2`
- `ease: 'sine.out' `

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
[Use the reproduction skill](../skills/fx-ec76ccae07cc/SKILL.md).
