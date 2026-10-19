# Channel color washes and drifting dot field

ID: fx-b43c3377bceb

## Visual preview
[Open the original live scene](/p/stepai-main/video-preview.html). Trigger: Original component state / clock / scroll / pointer as described. Target: .v-bg. Status: target animation API observed.

## Description
Chapter colors and glow interpolate over.7s;16 deterministic background dots drift on timed tracks.

Record type: motion / transition. Category: Scroll & storytelling / Interactive storytelling.

## Original source and attribution
[stepai-main/dist/live/video.js:163](../source-references/stepai-main/dist/live/video.js) (through line 248). Original project metadata and licensing files are retained in source-references/stepai-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, SVG, Web Animations API

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/stepai-main/video-preview.html on the library server. To reuse the exact scene in another site, copy public/projects/stepai-main, source-references/stepai-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Chapter colors and glow interpolate over.7s;16 deterministic background dots drift on timed tracks.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-b43c3377bceb/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-b43c3377bceb/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
    // Background: colour washes follow the active channel; dots drift.
    const wash = key => CHAPTERS.flatMap((c, i) => {
      const prev = CHAPTERS[(i + CHAPTERS.length - 1) % CHAPTERS.length];
      return [[c.s, { color: prev[key] }, EASE], [c.s + .7, { color: c[key] }]];
    });
    track($('.v-blob.a', stage), wash('color'));
    track($('.v-blob.b', stage), wash('glow'));
    $$('.v-dot', stage).forEach((dot, i) => track(dot, [[0, { transform: 'translate(0,0)', opacity: 0 }], [1, { opacity: .6 }], [T - 1, { opacity: .6 }], [T, { transform: `translate(${(i % 2 ? 1 : -1) * (3 + i % 5)}em,-${8 + i % 7}em)`, opacity: 0 }]]));

    // Hub: pops in, draws the mark, pulses whenever a message arrives, bursts at the end.
    track($('.v-hub-label', stage), [[.9, { opacity: 0, transform: 'translateY(.8em)' }, EASE], [1.4, { opacity: 1, transform: 'none' }], [18.5, { opacity: 1, transform: 'none' }, EASE], [18.9, { opacity: 0, transform: 'translateY(.4em)' }]]);
    track($('.v-hub .v-mark-track', stage), [[.25, { strokeDashoffset: 100 }, EASE], [1.4, { strokeDashoffset: 0 }], [18.5, { strokeDashoffset: 0 }, EASE], [19, { strokeDashoffset: 100 }]]);
    $$('.v-mark-pulse', stage).forEach(p => track(p, [[0, { strokeDashoffset: 0, opacity: 0 }], [1.3, { opacity: 0 }], [1.6, { opacity: 1 }], [T, { strokeDashoffset: -600, opacity: 1 }]]));

    // Channel nodes: fly in, light up for their chapter, all together at the end.
    ns.forEach(n => {
      const node = $(`.v-node[data-node="${n.i}"]`, stage);
      const out = `translate(${(n.x * 1.1).toFixed(1)}em,${(n.y * 1.1).toFixed(1)}em) scale(.3)`;
      const f = [[0, { opacity: 0, transform: out }], [.45 + n.i * .08, { opacity: 0, transform: out }, POP], [1.1 + n.i * .08, { opacity: 1, transform: 'none' }]];
      CHANNELS.forEach((c, j) => {
        const on = j === n.i;
        const to = on ? { opacity: 1, transform: 'scale(1.34)' } : { opacity: .42, transform: 'scale(.9)' };
        f.push([c.s, { opacity: 1, transform: 'none' }, EASE], [c.s + .4, to], [c.e - .3, to, EASE], [c.e, { opacity: 1, transform: 'none' }]);
      });
      f.push([16.05 + n.i * .06, { opacity: 1, transform: 'none' }, POP], [16.45 + n.i * .06, { opacity: 1, transform: 'scale(1.2)' }], [17.3, { opacity: 1, transform: 'scale(1.2)' }, EASE], [17.7, { opacity: 1, transform: 'none' }], [18.5, { opacity: 1, transform: 'none' }, EASE], [19, { opacity: 0, transform: 'scale(.4)' }]);
      track(node, f);
      const glow = [[0, { opacity: 0 }]];
      const c = CHANNELS[n.i];
      glow.push([c.s, { opacity: 0 }, EASE], [c.s + .4, { opacity: 1 }], [c.e - .3, { opacity: 1 }, EASE], [c.e, { opacity: 0 }], [16.1, { opacity: 0 }, EASE], [16.5, { opacity: .8 }], [18.4, { opacity: .8 }, EASE], [18.9, { opacity: 0 }]);
      track($('.v-node-glow', node), glow);

      // Wires draw in during the intro; the active channel's wire lights up in its colour.
      const wire = $$('.v-wire', stage)[n.i], hot = $$('.v-wire-hot', stage)[n.i];
      track(wire, [[.65 + n.i * .07, { strokeDashoffset: 1 }, EASE], [1.4 + n.i * .07, { strokeDashoffset: 0 }], [18.5, { strokeDashoffset: 0 }, EASE], [19, { strokeDashoffset: -1 }]]);
      const hf = [[c.s, { strokeDashoffset: 1 }, EASE], [c.s + .5, { strokeDashoffset: 0 }], [c.e - .3, { strokeDashoffset: 0 }, EASE], [c.e, { strokeDashoffset: -1 }],
        [16.04, { strokeDashoffset: -1 }], [16.05, { strokeDashoffset: 1 }, EASE], [16.55, { strokeDashoffset: 0 }], [18.5, { strokeDashoffset: 0 }, EASE], [19, { strokeDashoffset: -1 }]];
      if (c.s > 0) hf.unshift([c.s - .01, { strokeDashoffset: 1 }]);
      track(hot, hf);
    });

    // Message packets travel the wires: in = customer to hub, out = agent to customer.
    const sends = [[0, 'out', .3], [0, 'in', .85], [0, 'out', 1.55], [1, 'in', .55], [1, 'out', 1.55], [2, 'in', .35], [2, 'out', 1.6], [3, 'in', .35], [3, 'out', 1.1], [3, 'out', 1.45], [4, 'in', .95], [4, 'out', 1.6]];
    sends.forEach(([i, dir, at]) => packet(i, dir, CHANNELS[i].s + at));
    ns.forEach(n => packet(n.i, 'in', 16.1 + n.i * .06));
    function packet(i, dir, at) {
      const n = ns[i], { at: point } = curve(n);
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('r', '1.05');
      c.setAttribute('class', 'v-packet');
      c.style.fill = n.color;
      packets.append(c);
      const dur = .45, steps = 10, xy = k => { const p = point(dir === 'in' ? k : 1 - k); return `translate(${p[0].toFixed(2)}px,${p[1].toFixed(2)}px)`; };
      const f = [[at - .01, { opacity: 0, transform: xy(0) }], [at, { opacity: 1, transform: xy(0) }]];
      for (let s = 1; s <= steps; s++) f.push([at + dur * s / steps, { opacity: 1, transform: xy(s / steps) }]);
      f.push([at + dur + .06, { opacity: 0, transform: xy(1) }]);
      track(c, f);
      if (dir === 'in' && at < 16) hubPulses.push(at + dur);
    }
    hubPulses.push(16.62);
    const hubFrames = [[0, { transform: 'scale(0)' }], [.1, { transform: 'scale(0)' }, POP], [.75, { transform: 'scale(1)' }]];
    hubPulses.sort((a, b) => a - b).forEach(p => {
      const big = p > 16;
      hubFrames.push([p, { transform: 'scale(1)' }, EASE], [p + .15, { transform: `scale(${big ? 1.22 : 1.13})` }], [p + .5, { transform: 'scale(1)' }, EASE]);
    });
    hubFrames.push([18.5, { transform: 'scale(1)' }, EASE], [19, { transform: 'scale(0)' }]);
    track(hub, dedupe(hubFrames));
    [$('.v-ring', stage), $('.v-ring.b', stage)].forEach((ring, k) => {
      const f = [[0, { opacity: 0, transform: 'scale(1)' }]];
      hubPulses.forEach(p => { const t = p + k * .12; f.push([t, { opacity: .7, transform: 'scale(1)' }, EASE], [t + .7, { opacity: 0, transform: `scale(${p > 16 ? 3.2 : 2.2})` }]); });
      track(ring, dedupe(f));
    });

    // Finale: the network glides to the centre and the line lands underneath.
    const L2 = LAYOUTS[mode];
    const dx = (L2.finalCluster[0] - L2.cluster[0]) / L2.k, dy = (L2.finalCluster[1] - L2.cluster[1]) / L2.k;
    track(cluster, [[0, { transform: 'none', opacity: 1 }], [16, { transform: 'none', opacity: 1 }, IN_OUT], [16.7, { transform: `translate(${dx.toFixed(2)}em,${dy.toFixed(2)}em) scale(${L2.finalScale})`, opacity: 1 }], [18.6, { transform: `translate(${dx.toFixed(2)}em,${dy.toFixed(2)}em) scale(${L2.finalScale})`, opacity: 1 }, EASE], [19, { transform: `translate(${dx.toFixed(2)}em,${dy.toFixed(2)}em) scale(${L2.finalScale * .9})`, opacity: 0 }]]);
    $$('.v-final .v-w > span', stage).forEach((w, i) => show(w, 16.6 + i * .07, 18.7, { from: 'translateY(110%)', out: 'translateY(-110%)', dur: .6, ease: EASE }));
    $$('.v-final-logos > span', stage).forEach((logo, i) => show(logo, 17 + i * .08, 18.7, { from: 'translateY(1.5em) scale(.3) rotate(-25deg)', out: 'scale(.6)', dur: .5 }));

    // Captions: words rise out of a mask for each chapter.
    $$('.v-cap', stage).forEach((cap, i) => {
      const c = CHAPTERS[i];
      const until = i === 0 ? 1.85 : c.e - .1;
      show($('.v-cap-chip', cap), c.s + .05, until, { from: 'translateY(.8em) scale(.9)', dur: .4 });
      $$('.v-w > span', cap).forEach((w, k) => show(w, c.s + .12 + k * .06, until, { from: 'translateY(110%) rotate(4deg)', out: 'translateY(-110%)', dur: .55, ease: EASE }));
    });
```

## Customization
- `ease: EASE `
- `ease: EASE `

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
[Use the reproduction skill](../skills/fx-b43c3377bceb/SKILL.md).
