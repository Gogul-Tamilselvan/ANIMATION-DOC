# .epilogue heading visual treatment

ID: fx-f6cda8ef9ee9

## Visual preview
[Open the original live scene](/p/GoT-main/). Trigger: Mount, timeline, or component state. Target: .epilogue-heading. Status: target found · motion unverified.

## Description
Visual treatment for .epilogue-heading. font-family: var(--font-display); font-weight: 600; font-size: clamp(1.9rem, 5.2vw, 4.2rem); letter-spacing: 0.26em; text-indent: 0.26em; text-transform: uppercase; line-height: 1.15; text-wrap: balance; background: linear-gradient(180deg, #fbfaf6 0%, #e6e2d6 32%, #9b968a 48%, #f2eee2 58%, #746f62 100%); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 1px 1px rgba(255, 255, 250, 0.22)) drop-shadow(0

Record type: static visual technique. Category: Typography / Text and typography animations.

## Original source and attribution
[GoT-main/src/styles/epilogue.css:62](../source-references/GoT-main/src/styles/epilogue.css) (through line 83). Original project metadata and licensing files are retained in source-references/GoT-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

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
1. text-transform: uppercase;
2. background: linear-gradient(180deg,
3. -webkit-background-clip: text;
4. background-clip: text;
5. filter:
6. drop-shadow(0 1px 1px rgba(255, 255, 250, 0.22))
7. drop-shadow(0 3px 24px rgba(6, 8, 14, 0.9));
8. opacity: 0;
9. will-change: opacity, transform, filter;

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/typography/fx-f6cda8ef9ee9/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/typography/fx-f6cda8ef9ee9/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css


.epilogue-heading {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(1.9rem, 5.2vw, 4.2rem);
  letter-spacing: 0.26em;
  text-indent: 0.26em;
  text-transform: uppercase;
  line-height: 1.15;
  text-wrap: balance;
  background: linear-gradient(180deg,
    #fbfaf6 0%, #e6e2d6 32%, #9b968a 48%, #f2eee2 58%, #746f62 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter:
    drop-shadow(0 1px 1px rgba(255, 255, 250, 0.22))
    drop-shadow(0 3px 24px rgba(6, 8, 14, 0.9));
  opacity: 0;
  will-change: opacity, transform, filter;
}
```

## Customization
Follow the concrete values in the source excerpt. Do not invent a universal duration or easing for this effect.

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
[Use the reproduction skill](../skills/fx-f6cda8ef9ee9/SKILL.md).
