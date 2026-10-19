# Animated accessible service disclosure

ID: fx-bec3782aab4e

## Visual preview
[Open the original live scene](/p/gireesh-main/). Trigger: User click, tap, or press. Target: .service-list details. Status: target absent in tested states.

## Description
Summary click prevents default while animating details height via Web Animations API; desired-open state allows reversing rapid clicks; closing hides after finish and clears style.

Record type: motion / transition. Category: Visual treatments / Visual techniques.

## Original source and attribution
[gireesh-main/interactions.js:115](../source-references/gireesh-main/interactions.js) (through line 148). Original project metadata and licensing files are retained in source-references/gireesh-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
requestAnimationFrame, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/gireesh-main/ on the library server. To reuse the exact scene in another site, copy public/projects/gireesh-main, source-references/gireesh-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Summary click prevents default while animating details height via Web Animations API; desired-open state allows reversing rapid clicks; closing hides after finish and clears style.
2. state.animation = details.animate([{ height: startHeight + 'px' }, { height: endHeight + 'px' }], { duration: 340, easing: 'cubic-bezier(.22,1,.36,1)' });

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-bec3782aab4e/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-bec3782aab4e/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  const accordionStates = [];
  document.querySelectorAll('.service-list details').forEach((details) => {
    const summary = details.querySelector('summary');
    const content = details.querySelector('.service-detail');
    const state = { details, animation: null, desiredOpen: details.open };
    accordionStates.push(state);
    summary.addEventListener('click', (event) => {
      if (!motionAllowed() || typeof details.animate !== 'function') return;
      event.preventDefault();
      const startHeight = details.getBoundingClientRect().height;
      state.desiredOpen = state.animation ? !state.desiredOpen : !details.open;
      if (state.animation) {
        const prior = state.animation;
        state.animation = null;
        prior.onfinish = null;
        prior.cancel();
      }
      details.style.height = startHeight + 'px';
      details.style.overflow = 'hidden';
      details.open = true;
      details.classList.toggle('is-closing', !state.desiredOpen);
      const border = 1;
      const endHeight = state.desiredOpen ? summary.getBoundingClientRect().height + content.getBoundingClientRect().height + border : summary.getBoundingClientRect().height + border;
      state.animation = details.animate([{ height: startHeight + 'px' }, { height: endHeight + 'px' }], { duration: 340, easing: 'cubic-bezier(.22,1,.36,1)' });
      state.animation.onfinish = () => {
        details.open = state.desiredOpen;
        details.style.height = '';
        details.style.overflow = '';
        details.classList.remove('is-closing');
        state.animation = null;
      };
    });
  });

```

## Customization
- `duration: 340`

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
[Use the reproduction skill](../skills/fx-bec3782aab4e/SKILL.md).
