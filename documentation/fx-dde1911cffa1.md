# Large Spline robot pointer-tracking rig

ID: fx-dde1911cffa1

## Visual preview
[Open the original live scene](/p/Software-Developer-main/). Trigger: Load / scroll / pointer / click according to scene. Target: .rb. Status: target animation API observed.

## Description
Supplied robot scene retains lighting/materials; Head/Head2/Neck rig is damped to follow mouse while glass panels use independent scroll camera.

Record type: motion / transition. Category: 3D & perspective / 3D and perspective.

## Original source and attribution
[Software-Developer-main/script.js:900](../source-references/Software-Developer-main/script.js) (through line 960). Original project metadata and licensing files are retained in source-references/Software-Developer-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, CSS, Spline, WebGL

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Software-Developer-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Software-Developer-main, source-references/Software-Developer-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Supplied robot scene retains lighting/materials; Head/Head2/Neck rig is damped to follow mouse while glass panels use independent scroll camera.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/3d-perspective/fx-dde1911cffa1/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/3d-perspective/fx-dde1911cffa1/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  const RB = {
    scene: "https://prod.spline.design/9U1pA50upCe33lsu/scene.splinecode",
    runtime: "https://cdn.spline.design/@splinetool/runtime@2.0.13/build/runtime.js",
    zFar: -1500,         // where a panel starts, deep in the scene
    zPast: 760,          // where it ends, past the viewer
    lateral: 23,         // how far off-centre (vw) — panels pass beside the robot
    span: 0.62,          // how much of the timeline one panel occupies
    settle: 0.86,        // the journey ends here; the rest is breathing room
    look: 0.4,           // head yaw at the edge of the screen (rad, about 23deg)
    lookX: 0.07,         // a little chin lift as it turns
    tau: 0.34,           // damping: it follows, then catches up
  };

  const rbSection = document.querySelector(".rb");

  if (rbSection && typeof heroContent === "object" && heroContent.bigRobot) {
    const copy = heroContent.bigRobot;
    const canvas = rbSection.querySelector(".rb-canvas");
    const panelBox = rbSection.querySelector(".rb-panels");
    const pinEl = rbSection.querySelector(".rb-pin");
    const style = rbSection.style;

    /* — content (kept entirely out of the animation code) — */
    const fillList = (slot, items, tag) => {
      const el = document.querySelector(`[data-slot="${slot}"]`);
      if (!el || !Array.isArray(items)) return;
      el.replaceChildren(...items.map((t) => {
        const n = document.createElement(tag || "li");
        n.textContent = t;
        return n;
      }));
    };

    if (copy.labels) {
      setSlot("rb-label-l", copy.labels.left);
      setSlot("rb-label-r", copy.labels.right);
    }
    setSlot("rb-eyebrow", copy.eyebrow);
    setSlot("rb-title-1", copy.titleLines && copy.titleLines[0]);
    setSlot("rb-title-2", copy.titleLines && copy.titleLines[1]);
    setSlot("rb-sub", copy.description);
    setSlot("rb-hint", copy.hint);

    const cl = copy.closer;
    if (cl) {
      setSlot("rb-philo-1", cl.philosophy && cl.philosophy[0]);
      setSlot("rb-philo-2", cl.philosophy && cl.philosophy[1]);
      setSlot("rb-philo-note", cl.philosophyNote);
      setSlot("rb-mindset-title", cl.mindset && cl.mindset.title);
      fillList("rb-mindset-lines", cl.mindset && cl.mindset.lines);
      setSlot("rb-skills-title", cl.skills && cl.skills.title);
      setSlot("rb-exploring-title", cl.exploring && cl.exploring.title);
      fillList("rb-exploring-items", cl.exploring && cl.exploring.items);
      fillList("rb-end-lines", cl.ending && cl.ending.lines, "span");
      setSlot("rb-end-note", cl.ending && cl.ending.note);

      const groups = document.querySelector('[data-slot="rb-skill-groups"]');
      if (groups && cl.skills && Array.isArray(cl.skills.groups)) {
        groups.replaceChildren(...cl.skills.groups.map((g) => {
          const box = document.createElement("div");
          box.className = "rb-skill-group";
```

## Customization
- `damping: it follows`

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
[Use the reproduction skill](../skills/fx-dde1911cffa1/SKILL.md).
