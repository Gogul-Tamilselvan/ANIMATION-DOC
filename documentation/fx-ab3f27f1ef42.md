# Layered butterfly flight and wingbeat renderer

ID: fx-ab3f27f1ef42

## Visual preview
[Open the original live scene](/p/radhimaa-main/). Trigger: Chapter progress q and ambient clock. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Baked butterfly sprites follow q-derived closed-form flight paths with independently clocked wingbeats, rear/front masking, petals and motes.

Record type: visual behavior. Category: Canvas & particles / Canvas particles.

## Original source and attribution
[radhimaa-main/assets/js/wings.js:250](../source-references/radhimaa-main/assets/js/wings.js) (through line 310). Original project metadata and licensing files are retained in source-references/radhimaa-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, Canvas 2D

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/radhimaa-main/ on the library server. To reuse the exact scene in another site, copy public/projects/radhimaa-main, source-references/radhimaa-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Baked butterfly sprites follow q-derived closed-form flight paths with independently clocked wingbeats, rear/front masking, petals and motes.

Source conditions: []
Related files: assets/js/scrub.js

## Reusable implementation
[Context player](../animations/canvas-particles/fx-ab3f27f1ef42/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/canvas-particles/fx-ab3f27f1ef42/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  R.wings = function (opts) {
    var backC = opts.back, frontC = opts.front;
    if (!backC || !backC.getContext) return null;

    var bx2 = backC.getContext('2d');
    var fx2 = frontC ? frontC.getContext('2d') : null;
    if (!bx2) return null;

    var REDUCED = R.reduced;
    var S_FLY = 60, S_PET = 44, S_MOTE = 34;

    /* Four reds and four blues. The brief asked for crimson, ruby,
       rose, burgundy against deep blue, midnight, sapphire and
       blue-violet, and they are held apart far enough that a swarm
       of them does not average out to one colour. */
    var FLY_TONE = [
      /* Lifted from a first cut that measured fine and read wrong: at
         flight size a dark red butterfly on a blue sky is
         indistinguishable from a dark red petal, and the chapter has
         hundreds of those. Wings have to be brighter than the debris
         they share the air with. */
      /* [ margin, edge, core ] */
      ['rgba(74,6,20,.55)',   '#8e1024', '#f4526a'],   /* crimson  */
      ['rgba(60,4,18,.58)',   '#780c24', '#e0304e'],   /* ruby     */
      ['rgba(120,26,48,.48)', '#b03050', '#ff92a8'],   /* rose     */
      ['rgba(48,4,14,.60)',   '#5e0c1e', '#b02440'],   /* burgundy */
      ['rgba(8,14,58,.55)',   '#14225e', '#4a76de'],   /* sapphire */
      ['rgba(4,6,30,.60)',    '#0a1140', '#2a3f96'],   /* midnight */
      ['rgba(12,44,80,.50)',  '#1c4f7e', '#63b0e2'],   /* cyan-blue */
      ['rgba(28,16,74,.52)',  '#33227e', '#8a7cec']    /* blue-violet */
    ];
    var FIRST_BLUE = 4;

    var PET_TONE = [
      ['#6b0d1c', '#b81f33'],
      ['#b23a52', '#ef7f92'],
      ['#3d0812', '#7d1428'],
      ['#c98f9c', '#f6d9dc']
    ];
    var PET_LEVELS = 3;

    /* Screened light is the obvious choice for motes and it is wrong
       here: this chapter's ground is a sky at L 170, and adding light
       to that adds nothing you can see. They are drawn normally
       instead, in tones that sit *beside* the sky rather than above
       it — warm rose, pale violet, cream — so they read as motes in
       the air rather than as nothing at all. */
    var MOTE_TONE = ['rgba(255,196,206,', 'rgba(206,206,255,', 'rgba(255,240,214,'];

    var flySprite = null, flySoft = null, petSprite = null, moteSprite = null, heartSprite = null;
    var dpr = 1, cw = 0, ch = 0, map = null;
    var flies = [], petals = [], fore = [], motes = [], heart = [], escort = [];
    var wingClock = 0;

    /* ---------- cover / band mapping (see petals.js) ---------- */
    function remap() {
      var p = opts.plate;
      var s = Math.max(cw / p.w, ch / p.h);
      var dw = p.w * s, dh = p.h * s;
      var ox = (cw - dw) * (p.ox != null ? p.ox : 0.5);
      var oy = (ch - dh) * (p.oy != null ? p.oy : 0.5);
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
[Use the reproduction skill](../skills/fx-ab3f27f1ef42/SKILL.md).
