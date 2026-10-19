# Masked footer statement and column rise

ID: fx-c61f5abd73f1

## Visual preview
[Open the original live scene](/p/Software-Developer-main/). Trigger: Load / scroll / pointer / click according to scene. Target: .ft. Status: target animation API observed.

## Description
Scroll-reversible footer raises statement lines through masks and drifts footer columns upward.

Record type: motion / transition. Category: Typography / Text and typography.

## Original source and attribution
[Software-Developer-main/script.js:1431](../source-references/Software-Developer-main/script.js) (through line 1491). Original project metadata and licensing files are retained in source-references/Software-Developer-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Software-Developer-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Software-Developer-main, source-references/Software-Developer-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Scroll-reversible footer raises statement lines through masks and drifts footer columns upward.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/typography/fx-c61f5abd73f1/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/typography/fx-c61f5abd73f1/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  const ftSection = document.querySelector(".ft");

  if (ftSection && typeof heroContent === "object" && heroContent.footer) {
    const copy = heroContent.footer;
    const style = ftSection.style;
    const lines = [...ftSection.querySelectorAll(".ft-line")];
    const cols = ftSection.querySelector('[data-slot="ft-cols"]');
    const topBtn = ftSection.querySelector(".ft-top");
    const mail = ftSection.querySelector(".ft-mail");

    setSlot("ft-eyebrow", copy.eyebrow);
    setSlot("ft-head-1", copy.headline && copy.headline[0]);
    setSlot("ft-head-2", copy.headline && copy.headline[1]);
    setSlot("ft-line", copy.line);
    setSlot("ft-mail-label", copy.emailLabel);
    setSlot("ft-mail-address", copy.email);
    setSlot("ft-legal", copy.legal);
    setSlot("ft-note", copy.note);
    setSlot("ft-top", copy.backToTop);

    if (mail) {
      if (copy.email) mail.setAttribute("href", `mailto:${copy.email}`);
      else mail.remove();
    }

    /* link columns (+ an "Elsewhere" column only if social links exist) */
    if (cols) {
      const groups = [...(copy.columns || [])];
      if (Array.isArray(copy.social) && copy.social.length) {
        groups.push({ title: "Elsewhere", items: copy.social });
      }
      cols.replaceChildren(...groups.map((g, i) => {
        const box = document.createElement("div");
        box.className = "ft-col";
        box.style.transitionDelay = `${i * 60}ms`;
        const h = document.createElement("p");
        h.className = "ft-col-title";
        h.textContent = g.title;
        const ul = document.createElement("ul");
        (g.items || []).forEach((it) => {
          const li = document.createElement("li");
          const a = document.createElement("a");
          a.textContent = it.label;
          a.href = it.href || "#";
          if (/^https?:/.test(a.href)) { a.target = "_blank"; a.rel = "noopener"; }
          li.append(a);
          ul.append(li);
        });
        box.append(h, ul);
        return box;
      }));
    }

    /* — the reveal, scrubbed to scroll — */
    const clamp01 = (v) => Math.min(1, Math.max(0, v));
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    let p = 0, pTarget = 0, raf = null, lastT = 0, lastKey = null;

    const render = (v) => {
      const key = v.toFixed(4);
      if (key === lastKey) return;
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
[Use the reproduction skill](../skills/fx-c61f5abd73f1/SKILL.md).
