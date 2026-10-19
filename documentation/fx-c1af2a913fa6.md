# Header navigation stagger timing variants

ID: fx-c1af2a913fa6

## Visual preview
[Open the original live scene](/p/Mahira-main/). Trigger: Header intro state. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Six navigation links use transition delays 0.02/0.07/0.12/0.17/0.22/0.27 seconds; utility controls delay 0.34/0.39/0.44 seconds, search 0.3 seconds. These configure one coordinated header reveal.

Record type: interaction state. Category: Navigation & overlays / Navigation and menu animations.

## Original source and attribution
[Mahira-main/css/styles.css:275](../source-references/Mahira-main/css/styles.css) (through line 305). Original project metadata and licensing files are retained in source-references/Mahira-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Mahira-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Mahira-main, source-references/Mahira-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. .nav-side a:nth-child(1) { transition-delay: 0.02s; }
2. .nav-side a:nth-child(2) { transition-delay: 0.07s; }
3. .nav-side a:nth-child(3) { transition-delay: 0.12s; }
4. .nav-side a:nth-child(4) { transition-delay: 0.17s; }
5. .nav-side a:nth-child(5) { transition-delay: 0.22s; }
6. .nav-side a:nth-child(6) { transition-delay: 0.27s; }
7. width: 44px; height: 44px;         /* comfortable touch target */
8. opacity: 0; transform: translateY(-10px);
9. transition: color 0.3s var(--ease), opacity 0.7s var(--ease), transform 0.7s var(--ease);
10. body.is-ready .util { opacity: 1; transform: none; }
11. width: 21px; height: 21px;
12. fill: none; stroke: currentColor; stroke-width: 1.35;
13. transition: transform 0.35s var(--ease);
14. .util:hover svg { transform: translateY(-2px); }
15. .util-wrap:nth-of-type(1) .util { transition-delay: 0.34s; }
16. .util-wrap:nth-of-type(2) .util { transition-delay: 0.39s; }
17. .util-wrap:nth-of-type(3) .util { transition-delay: 0.44s; }
18. #searchBtn { transition-delay: 0.3s; }

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/navigation-overlays/fx-c1af2a913fa6/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/navigation-overlays/fx-c1af2a913fa6/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.nav-side a:nth-child(1) { transition-delay: 0.02s; }
.nav-side a:nth-child(2) { transition-delay: 0.07s; }
.nav-side a:nth-child(3) { transition-delay: 0.12s; }
.nav-side a:nth-child(4) { transition-delay: 0.17s; }
.nav-side a:nth-child(5) { transition-delay: 0.22s; }
.nav-side a:nth-child(6) { transition-delay: 0.27s; }

/* ---------- utilities ---------- */
.nav-utils { display: flex; align-items: center; gap: var(--util-gap); }
.util-wrap { position: relative; }
.util {
  position: relative;
  display: inline-flex; align-items: center; justify-content: center;
  width: 44px; height: 44px;         /* comfortable touch target */
  color: rgba(240, 232, 210, 0.96);
  opacity: 0; transform: translateY(-10px);
  transition: color 0.3s var(--ease), opacity 0.7s var(--ease), transform 0.7s var(--ease);
}
body.is-ready .util { opacity: 1; transform: none; }
.util svg {
  width: 21px; height: 21px;
  fill: none; stroke: currentColor; stroke-width: 1.35;
  stroke-linecap: round; stroke-linejoin: round;
  transition: transform 0.35s var(--ease);
}
.util:hover { color: var(--gold-light); }
.util:hover svg { transform: translateY(-2px); }
.util-wrap:nth-of-type(1) .util { transition-delay: 0.34s; }
.util-wrap:nth-of-type(2) .util { transition-delay: 0.39s; }
.util-wrap:nth-of-type(3) .util { transition-delay: 0.44s; }
#searchBtn { transition-delay: 0.3s; }
```

## Customization
- `delay: 0.02s`
- `delay: 0.07s`
- `delay: 0.12s`
- `delay: 0.17s`
- `delay: 0.22s`
- `delay: 0.27s`
- `delay: 0.34s`
- `delay: 0.39s`
- `delay: 0.44s`
- `delay: 0.3s`

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-c1af2a913fa6/SKILL.md).
