# Black flash chapter handoff

ID: fx-560cecfb0df8

## Visual preview
[Open the original live scene](/p/Software-Developer-main/). Trigger: Load / scroll / pointer / click according to scene. Target: .wk-space. Status: target found · motion unverified.

## Description
Black flash overlay masks entry/exit into selected works; callbacks run at midpoint.

Record type: visual behavior. Category: Transitions / Page transitions.

## Original source and attribution
[Software-Developer-main/script.js:658](../source-references/Software-Developer-main/script.js) (through line 718). Original project metadata and licensing files are retained in source-references/Software-Developer-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Software-Developer-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Software-Developer-main, source-references/Software-Developer-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Black flash overlay masks entry/exit into selected works; callbacks run at midpoint.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/transitions/fx-560cecfb0df8/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/transitions/fx-560cecfb0df8/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  const flashTo = (midFn, done) => {
    if (!flashEl) { midFn(); if (done) done(); return; }
    const fast = reduceMotion.matches;
    flashEl.classList.add("is-on");
    window.setTimeout(() => {
      midFn();
      window.setTimeout(() => {
        flashEl.classList.remove("is-on");
        if (done) window.setTimeout(done, fast ? 20 : 240);
      }, fast ? 40 : 170);
    }, fast ? 50 : 270);
  };

  if (wk && typeof heroContent === "object" && heroContent.works) {
    const space = wk.querySelector(".wk-space");
    const scroller = wk.querySelector(".wk-scroll");
    const track = wk.querySelector(".wk-track");
    const backBtn = wk.querySelector(".wk-back");
    const idxEl = wk.querySelector("[data-wk-idx]");
    const totalEl = wk.querySelector("[data-wk-total]");
    const detail = wk.querySelector(".wk-detail");
    const detailClose = wk.querySelector(".wk-detail-close");
    const detailImg = wk.querySelector(".wk-detail-media img");
    const detailTitle = wk.querySelector(".wk-detail-title");
    const mainEl = document.querySelector("main");

    const projects = (heroContent.works.projects || []).filter((p) => !p.teaser);
    const pad2 = (n) => String(n).padStart(2, "0");
    const ARROW =
      '<svg viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.6" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M1 6h15M11 1l5 5-5 5"/></svg>';

    /* — build the stages: intro, one per project, outro — */
    const screens = [];
    const addScreen = (el, side) => {
      el.classList.add("wk-scr");
      space.append(el);
      screens.push({ el, side });
    };

    {
      const intro = document.createElement("div");
      intro.innerHTML =
        '<div class="wk-intro">' +
        '<h2 class="wk-title">My <i>Selected</i> <b>Works</b><sup>&reg;</sup></h2>' +
        `<p class="wk-sub">${pad2(projects.length)} Projects &middot; Scroll to travel</p>` +
        '<span class="wk-hint"><svg viewBox="0 0 12 14" fill="none" stroke="currentColor" ' +
        'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M6 1v11M1.5 8 6 12.5 10.5 8"/></svg></span></div>';
      addScreen(intro, 0);
    }

    projects.forEach((p, i) => {
      const scr = document.createElement("div");
      const ghost = document.createElement("span");
      ghost.className = "wk-ghost";
      ghost.textContent = pad2(i + 1);
      const glass = document.createElement("article");
      glass.className = "wk-glass";
      if (p.accent) glass.style.setProperty("--wa", p.accent);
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
[Use the reproduction skill](../skills/fx-560cecfb0df8/SKILL.md).
