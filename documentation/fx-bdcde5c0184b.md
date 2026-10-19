# Visibility-aware demo autoplay timer

ID: fx-bdcde5c0184b

## Visual preview
[Open the original live scene](/p/stepai-main/). Trigger: Load / scroll / simulated conversation / interaction. Target: .feature-bottom. Status: target animation API observed.

## Description
RAF progress fills active chip and advances scenario at duration; hover/visibility/reduced-motion control autoplay.

Record type: motion / transition. Category: Hover & state / Micro interactions.

## Original source and attribution
[stepai-main/dist/live/explorer.js:152](../source-references/stepai-main/dist/live/explorer.js) (through line 187). Original project metadata and licensing files are retained in source-references/stepai-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, CSS, Web Animations API

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/stepai-main/ on the library server. To reuse the exact scene in another site, copy public/projects/stepai-main, source-references/stepai-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. RAF progress fills active chip and advances scenario at duration; hover/visibility/reduced-motion control autoplay.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/hover-state/fx-bdcde5c0184b/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/hover-state/fx-bdcde5c0184b/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
export function createAutoplay({ root, hoverArea, duration, advance, reduced }) {
  let visible = false, hovering = false, off = false, idleUntil = 0, elapsed = 0, last = 0;
  if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: .45 }).observe(root);
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'autoplay-toggle';
  toggle.setAttribute('aria-pressed', 'true');
  toggle.innerHTML = '<i></i><span>Auto-play on</span>';
  $('.feature-bottom', root)?.prepend(toggle);
  toggle.addEventListener('click', event => {
    event.stopPropagation();
    off = !off; elapsed = 0;
    toggle.setAttribute('aria-pressed', String(!off));
    toggle.lastElementChild.textContent = off ? 'Auto-play off' : 'Auto-play on';
  });
  const hold = () => { idleUntil = performance.now() + 15000; elapsed = 0; };
  root.addEventListener('pointerdown', event => { if (!event.target.closest('.autoplay-toggle')) hold(); });
  root.addEventListener('keydown', hold);
  hoverArea.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') hovering = true; });
  hoverArea.addEventListener('pointerleave', () => { hovering = false; });

  function tick(time) {
    const dt = last ? Math.min(100, time - last) : 0; last = time;
    const running = visible && !hovering && !off && !document.hidden && performance.now() > idleUntil && !reduced();
    if (running) {
      elapsed += dt;
      if (elapsed >= duration) { elapsed = 0; advance(); }
    }
    const active = $('.feature-selector.active', root);
    if (active) active.style.setProperty('--autoplay', (elapsed / duration).toFixed(4));
    root.classList.toggle('autoplay-running', running);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  return { reset() { elapsed = 0; } };
}
```

## Customization
Follow the concrete values in the source excerpt. Do not invent a universal duration or easing for this effect.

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
[Use the reproduction skill](../skills/fx-bdcde5c0184b/SKILL.md).
