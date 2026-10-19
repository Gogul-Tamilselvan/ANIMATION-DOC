# Footer live interaction states

ID: fx-5b1fcf27cb1b

## Visual preview
[Open the original live scene](/p/stepai-main/). Trigger: Load / scroll / simulated conversation / interaction. Target: .footer-stage. Status: target found · motion unverified.

## Description
Footer controller animates dynamic footer interaction feedback.

Record type: motion / transition. Category: Hover & state / Micro interactions.

## Original source and attribution
[stepai-main/dist/live/footer.js:7](../source-references/stepai-main/dist/live/footer.js) (through line 67). Original project metadata and licensing files are retained in source-references/stepai-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, CSS, Web Animations API

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/stepai-main/ on the library server. To reuse the exact scene in another site, copy public/projects/stepai-main, source-references/stepai-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Footer controller animates dynamic footer interaction feedback.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/hover-state/fx-5b1fcf27cb1b/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/hover-state/fx-5b1fcf27cb1b/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
export function initFooter({ reduced }) {
  const footer = $('#site-footer');
  if (!footer) return;
  const stage = $('.footer-stage', footer);
  const letters = $$('.footer-word > *', footer);
  const mark = $('.footer-mark', footer);
  const up = $('.footer-up i', footer), upLink = $('.footer-up', footer);
  const pointer = { x: 0, y: 0, active: false };
  const state = letters.map(() => ({ lift: 0, fill: 0 }));
  let centres = [], markBox = null, upBox = null, frame = 0, visible = false, wave = -1, waveStart = 0;

  function measure() {
    const box = stage.getBoundingClientRect();
    centres = letters.map(el => ({ x: box.left + el.offsetLeft + el.offsetWidth / 2, y: box.top + el.offsetTop + el.offsetHeight / 2, h: el.offsetHeight }));
    markBox = mark.getBoundingClientRect();
    // Measure the untransformed link so the leaning icon doesn't chase itself.
    const link = upLink.getBoundingClientRect();
    upBox = { left: link.right - up.offsetWidth, top: link.top + (link.height - up.offsetHeight) / 2, width: up.offsetWidth, height: up.offsetHeight };
  }
  const request = () => { if (!frame) frame = requestAnimationFrame(update); };

  function update(time) {
    frame = 0;
    measure();
    const calm = reduced();
    let moving = false;

    // Letters climb in as the stage reaches its resting place at the bottom of the page.
    const box = stage.getBoundingClientRect();
    const rest = footer.getBoundingClientRect().bottom - box.top;
    const climb = calm ? 1 : smooth(innerHeight, innerHeight - rest * .92, box.top);
    const reach = Math.max(260, box.height * 1.25);

    letters.forEach((el, i) => {
      const c = centres[i];
      const near = pointer.active ? clamp(1 - Math.hypot(pointer.x - c.x, pointer.y - c.y) / reach) : 0;
      let target = near * near * (3 - 2 * near);
      // Idle wave: a light runs along the letters on its own every few seconds.
      if (wave >= 0) {
        const t = (time - waveStart) / 1000 - i * .09;
        target = Math.max(target, t > 0 && t < .7 ? Math.sin(t / .7 * Math.PI) : 0);
      }
      const s = state[i];
      s.lift = lerp(s.lift, target, .16);
      s.fill = lerp(s.fill, target, .12);
      if (Math.abs(s.lift - target) > .002 || Math.abs(s.fill - target) > .002) moving = true;
      const rise = smooth(i * .07, .5 + i * .07, climb);
      const lift = calm ? 0 : -s.lift * c.h * .16;
      el.style.transform = `translate3d(0,${((1 - rise) * (60 + i * 16)).toFixed(2)}%,0) translateY(${lift.toFixed(2)}px)`;
      el.style.opacity = String(.15 + .85 * rise);
      el.style.setProperty('--fill', s.fill.toFixed(3));
    });
    if (wave >= 0 && (time - waveStart) / 1000 > letters.length * .09 + .8) wave = -1;

    // The mark tilts toward the pointer; the up button leans toward it.
    if (!calm && pointer.active) {
      const mx = (pointer.x - (markBox.left + markBox.width / 2)) / innerWidth;
      const my = (pointer.y - (markBox.top + markBox.height / 2)) / innerHeight;
      mark.style.transform = `perspective(700px) rotateY(${(mx * 28).toFixed(2)}deg) rotateX(${(-my * 22).toFixed(2)}deg)`;
      const dx = pointer.x - (upBox.left + upBox.width / 2), dy = pointer.y - (upBox.top + upBox.height / 2);
      const pull = clamp(1 - Math.hypot(dx, dy) / 120);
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
[Use the reproduction skill](../skills/fx-5b1fcf27cb1b/SKILL.md).
