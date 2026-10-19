# Nineteen-second responsive channel motion graphic

ID: fx-f30fc93f08da

## Visual preview
[Open the original live scene](/p/stepai-main/video-preview.html). Trigger: Original component state / clock / scroll / pointer as described. Target: #channel-video. Status: target animation API observed.

## Description
All WAAPI tracks share19000ms infinite clock and seek/play/pause together. Intro0–2s, five channel chapters and16s closing; wide/tall use separate coordinates, scales and aspect ratios.

Record type: visual behavior. Category: Scroll & storytelling / Interactive storytelling.

## Original source and attribution
[stepai-main/dist/live/video.js:11](../source-references/stepai-main/dist/live/video.js) (through line 96). Original project metadata and licensing files are retained in source-references/stepai-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, SVG, Web Animations API

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/stepai-main/video-preview.html on the library server. To reuse the exact scene in another site, copy public/projects/stepai-main, source-references/stepai-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. All WAAPI tracks share19000ms infinite clock and seek/play/pause together. Intro0–2s, five channel chapters and16s closing; wide/tall use separate coordinates, scales and aspect ratios.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-f30fc93f08da/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-f30fc93f08da/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
const CHAPTERS = [
  { key: 'intro', color: '#2c9cfa', glow: '#7b5cff', s: 0, e: 2 },
  { key: 'wa', name: 'WhatsApp', color: '#25d366', glow: '#2c9cfa', s: 2, e: 4.8 },
  { key: 'ig', name: 'Instagram', color: '#e1306c', glow: '#f58529', s: 4.8, e: 7.6 },
  { key: 'ms', name: 'Messenger', color: '#7b5cff', glow: '#0a7cff', s: 7.6, e: 10.4 },
  { key: 'web', name: 'Website', color: '#2c9cfa', glow: '#25d366', s: 10.4, e: 13.2 },
  { key: 'ph', name: 'Phone calls', color: '#ff8a3d', glow: '#f8b403', s: 13.2, e: 16 },
  { key: 'final', color: '#2c9cfa', glow: '#e1306c', s: 16, e: 19 }
];
const CHANNELS = CHAPTERS.slice(1, 6);
const ANGLES = [-90, -18, 54, 126, 198];
const R = 13;
const LAYOUTS = {
  wide: { ratio: 56.25, cluster: [25, 33], k: 1, finalCluster: [50, 22], finalScale: .82, panel: [71, 28.5], pk: 1, cap: [5, 5], ck: 1, final: [50, 41], fk: 1, fw: 92 },
  tall: { ratio: 156, cluster: [50, 42], k: 1.35, finalCluster: [50, 46], finalScale: 1, panel: [50, 108], pk: 2.1, cap: [7, 4.5], ck: 2, final: [50, 84], fk: 2, fw: 44 }
};
const MARK = 'M183 333C102 333 36 267 36 186C36 105 102 39 183 39C230 39 264 67 285 105L375 267C396 305 430 333 477 333C558 333 624 267 624 186C624 105 558 39 477 39L477 112L372 112L372 188L282 188L282 256L183 256Z';

const words = (text, cls = '') => text.split(' ').map(w => `<span class="v-w ${cls}"><span>${escapeHTML(w)}</span></span>`).join(' ');
const check = icon('check', 14, 2.4);

export function initVideo({ reduced, CHANNELS: copy, DEMOS }) {
  const root = $('#channel-video');
  if (!root) return;
  const frame = $('#vid-frame', root), stage = $('#vid-stage', root);
  const chips = $$('[data-chapter]', root);
  const phone = matchMedia('(max-width: 699px)');
  let anims = [], mode = '', playing = false, userSeeked = false, focus = 0;

  // ---------- Scene markup ----------
  function nodes() {
    return CHANNELS.map((c, i) => {
      const a = ANGLES[i] * Math.PI / 180;
      return { ...c, i, x: Math.cos(a) * R, y: Math.sin(a) * R };
    });
  }
  function curve(n) {
    const len = Math.hypot(n.x, n.y), ux = n.x / len, uy = n.y / len;
    const s = [n.x - ux * 3.4, n.y - uy * 3.4], e = [ux * 5.6, uy * 5.6];
    const m = [(s[0] + e[0]) / 2 - uy * 2.4, (s[1] + e[1]) / 2 + ux * 2.4];
    const at = t => [0, 1].map(k => (1 - t) ** 2 * s[k] + 2 * (1 - t) * t * m[k] + t * t * e[k]);
    return { d: `M${s[0].toFixed(2)} ${s[1].toFixed(2)}Q${m[0].toFixed(2)} ${m[1].toFixed(2)} ${e[0].toFixed(2)} ${e[1].toFixed(2)}`, at };
  }
  function bubble(kind, text, at, extra = '') {
    const who = kind === 'ai' ? `<span class="vb-who">${icon('spark', 11)} AI agent</span>` : '';
    return `<div class="vb ${kind}" data-at="${at}" ${extra}>${who}${escapeHTML(text)}</div>`;
  }
  const typing = (from, until) => `<div class="vtyping" data-at="${from}" data-until="${until}"><i></i><i></i><i></i></div>`;
  const slot = (...items) => `<div class="vslot">${items.join('')}</div>`;
  const chip = (text, at = 2.05) => `<div class="vp-chip" data-at="${at}">${check}<span>${escapeHTML(text)}</span></div>`;
  const head = (c, title, sub) => `<div class="vp-head"><span class="vp-logo">${channelMark(c.name, 24)}</span><span><b>${title}</b><small>${sub}</small></span><span class="vp-status"><i></i>AI agent on</span></div>`;

  function panels() {
    const [wa, ig, ms, web, ph] = CHANNELS;
    return [
      `<div class="v-panel vp-wa" style="--c:${wa.color}">${head(wa, 'Your store', 'WhatsApp Business')}<div class="vp-body">
        <div class="vb out campaign" data-at=".25"><img src="assets/industries/ecommerce.webp" alt=""><span>Hi Maya, your new offer is here ✨</span><small class="vb-tag">Campaign · personalised</small></div>
        ${bubble('in', copy[0].question, .85)}
        ${slot(typing(1.05, 1.5), bubble('ai', copy[0].answer, 1.5))}
      </div>${chip(copy[0].result)}</div>`,
      `<div class="v-panel vp-ig" style="--c:${ig.color}">${head(ig, 'yourstore', 'Instagram')}<div class="vp-body">
        <div class="vp-post"><img src="assets/industries/ecommerce.webp" alt=""><span class="vp-heart" data-at=".3" data-until="1.2" data-from="scale(0)" data-out="scale(1.7)">${'<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.8 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3 1.7-1.8 3.2-3 5.3-3 3.7 0 5.9 3.8 4.3 7.3C19.5 16.4 12 21 12 21Z"/></svg>'}</span></div>
        <div class="vp-comment" data-at=".5"><span class="vp-av">MP</span><span><b>maya.p</b> ${escapeHTML(DEMOS[0][1].question)} 🔗</span></div>
        <div class="vp-divider" data-at=".95"><span>${icon('send', 12)} Private reply sent</span></div>
        ${slot(typing(1.05, 1.5), bubble('ai', DEMOS[0][1].answer, 1.5))}
      </div>${chip(DEMOS[0][1].result)}</div>`,
      `<div class="v-panel vp-ms" style="--c:${ms.color}">${head(ms, 'Your business', 'Messenger')}<div class="vp-body">
        ${bubble('in', copy[2].question, .3)}
        <div class="vp-know"><small data-at=".5">Using your information</small>${[['globe', 'Website'], ['file', 'FAQs'], ['file', 'Documents']].map(([ic, label], i) => `<span data-at="${.6 + i * .12}" data-from="translateX(-5em) scale(.6)">${ic === 'globe' ? icon('globe', 14) : '📄'} ${label}</span>`).join('')}</div>
        ${slot(typing(1.0, 1.55), bubble('ai', copy[2].answer, 1.55))}
      </div>${chip('Answers from your information')}</div>`,
      `<div class="v-panel vp-web" style="--c:${web.color}"><div class="vp-browser"><i></i><i></i><i></i><span>${icon('globe', 12)} yourbusiness.com</span></div><div class="vp-body">
        <div class="vp-skel"><b></b><i></i></div>
        ${bubble('in', copy[3].question, .3)}
        ${slot(typing(.6, 1.05), bubble('ai', 'Of course. Share a little about your business so our team can prepare.', 1.05))}
        <div class="vp-lead" data-at="1.4" data-from="translateX(4em) scale(.9)"><b>${icon('people', 14)} New lead</b>
          <span data-at="1.55">Name <em>Jordan Lee</em>${check}</span><span data-at="1.7">Interest <em>Product demo</em>${check}</span><span data-at="1.85">Saved to CRM <em>with the chat</em>${check}</span></div>
      </div>${chip(copy[3].result, 2.1)}</div>`,
      `<div class="v-panel vp-ph" style="--c:${ph.color}">${head(ph, 'Customer call', 'Phone · AI calling agent')}<div class="vp-body vp-call">
        <div class="vp-caller"><i class="vp-wave" data-wave="0"></i><i class="vp-wave" data-wave="1"></i><i class="vp-wave" data-wave="2"></i><span>${icon('phone', 30)}</span></div>
        ${slot(`<p class="vp-state" data-at="0" data-until=".55">Incoming call…</p>`, `<p class="vp-state live" data-at=".55"><i></i>AI agent answered · 0:04</p>`)}
        <div class="vp-bars" data-at=".55">${Array.from({ length: 22 }, (_, i) => `<i data-bar="${i}"></i>`).join('')}</div>
        ${bubble('in', copy[4].question, .95)}
        ${slot(typing(1.15, 1.6), bubble('ai', copy[4].answer, 1.6))}
      </div>${chip(copy[4].result)}</div>`
    ].join('');
```

## Customization
- `--c:${wa.color`
- `--c:${ig.color`
- `--c:${ms.color`
- `--c:${web.color`
- `--c:${ph.color`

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
[Use the reproduction skill](../skills/fx-f30fc93f08da/SKILL.md).
