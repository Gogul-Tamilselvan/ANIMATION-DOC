# WAAPI hero line and support entrance

ID: fx-5ad81e59ecaf

## Visual preview
[Open the original live scene](/p/stepai-main/). Trigger: Load / scroll / simulated conversation / interaction. Target: .hero-copy .line>span. Status: computed state change observed.

## Description
Headlines translateY112% to0,1050ms,1010ms+i90 delay; hero-enter fade14px rise750ms,1360ms+i70 delay.

Record type: motion / transition. Category: Loaders & entrances / Loading sequences.

## Original source and attribution
[stepai-main/dist/motion.js:103](../source-references/stepai-main/dist/motion.js) (through line 163). Original project metadata and licensing files are retained in source-references/stepai-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, CSS, Web Animations API

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/stepai-main/ on the library server. To reuse the exact scene in another site, copy public/projects/stepai-main, source-references/stepai-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Headlines translateY112% to0,1050ms,1010ms+i90 delay; hero-enter fade14px rise750ms,1360ms+i70 delay.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/loaders-entrances/fx-5ad81e59ecaf/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/loaders-entrances/fx-5ad81e59ecaf/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function playOpening(initial = false) {
    openingAnimations.forEach(a => a.cancel()); openingAnimations = [];
    openingDone = reduced() || scrollY > 100 || (initial && arrivedLate);
    openingStart = performance.now();
    all('.hero-copy .line>span').forEach((el, i) => {
      if (openingDone) { el.style.transform = 'none'; return; }
      el.style.removeProperty('transform');
      openingAnimations.push(el.animate([{ transform: 'translateY(112%)' }, { transform: 'translateY(0)' }], { delay: 1010 + i * 90, duration: 1050, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' }));
    });
    all('.hero-enter').forEach((el, i) => {
      if (openingDone) { el.style.opacity = '1'; el.style.transform = 'none'; return; }
      el.style.removeProperty('opacity'); el.style.removeProperty('transform');
      openingAnimations.push(el.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'translateY(0)' }], { delay: 1360 + i * 70, duration: 750, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' }));
    });
    openingButton.setAttribute('aria-pressed', 'false');
    requestTick();
  }
  openingButton.addEventListener('click', () => playOpening());

  function measure() {
    const h = stage.offsetHeight, w = stage.clientWidth;
    metrics = {
      pageHeight: document.documentElement.scrollHeight,
      viewHeight: innerHeight,
      stageTop: top(section), stageHeight: section.offsetHeight,
      pinHeight: h, width: w, header: q('.site-header').offsetHeight,
      cw: cards[0].offsetWidth, ch: cards[0].offsetHeight,
      heroTop: top(hero), heroHeight: hero.offsetHeight, heroWidth: hero.clientWidth,
      hcw: heroCards[0].offsetWidth, hch: heroCards[0].offsetHeight,
      storyTop: top(story), storyHeight: story.offsetHeight
    };
    sections = all('.live-inbox,.flow-card,.human-card,.personal-card').map(el => ({el,top:top(el),height:el.offsetHeight}));
    targetY = scrollY;
    requestTick();
  }
  function requestTick() { if (!frame) frame = requestAnimationFrame(tick); }
  function readScroll() {
    targetY = scrollY;
    if (!openingDone && targetY > 100) {
      openingDone = true;
      openingAnimations.forEach(a => { try { a.finish(); } catch {} });
    }
    requestTick();
  }

  function tick(now) {
    frame = 0;
    if (!metrics) return;
    const dt = Math.min(50, lastTime ? now - lastTime : 16.667); lastTime = now;
    // Exponential damping is independent of display refresh rate.
    const alpha = 1 - Math.exp(-dt / 72);
    currentY = reduced() || Math.abs(targetY - currentY) < .08 ? targetY : lerp(currentY, targetY, alpha);
    const m = metrics, mobile = phone.matches;
    progressBar.style.transform = `scaleX(${clamp(currentY / Math.max(1, m.pageHeight - m.viewHeight))})`;
    if (reduced()) return;

    const seconds = openingDone ? 3 : (now - openingStart) / 1000;
    if (seconds > 2.8) openingDone = true;
    heroCards.forEach((el, i) => {
      const p = heroPose(i, seconds, m.heroWidth, m.heroHeight, mobile);
      const leave = clamp((currentY - m.heroTop) / m.heroHeight);
```

## Customization
- `delay: 1010 + i * 90`
- `duration: 1050`
- `delay: 1360 + i * 70`
- `duration: 750`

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
[Use the reproduction skill](../skills/fx-5ad81e59ecaf/SKILL.md).
