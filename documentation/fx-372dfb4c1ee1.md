# Footer tilted mark and magnetic up icon

ID: fx-372dfb4c1ee1

## Visual preview
[Open the original live scene](/p/stepai-main/). Trigger: Scroll / pointer / idle. Target: .footer-col. Status: target found · motion unverified.

## Description
Pointer sets perspective700 rotateY28*mx/rotateX-22*my; up icon pulls within120px by displacement*.35.

Record type: motion / transition. Category: Pointer & physics / Cursor and pointer.

## Original source and attribution
[stepai-main/dist/live/footer.js:63](../source-references/stepai-main/dist/live/footer.js) (through line 123). Original project metadata and licensing files are retained in source-references/stepai-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/stepai-main/ on the library server. To reuse the exact scene in another site, copy public/projects/stepai-main, source-references/stepai-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Pointer sets perspective700 rotateY28*mx/rotateX-22*my; up icon pulls within120px by displacement*.35.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/pointer-physics/fx-372dfb4c1ee1/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-372dfb4c1ee1/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
      const mx = (pointer.x - (markBox.left + markBox.width / 2)) / innerWidth;
      const my = (pointer.y - (markBox.top + markBox.height / 2)) / innerHeight;
      mark.style.transform = `perspective(700px) rotateY(${(mx * 28).toFixed(2)}deg) rotateX(${(-my * 22).toFixed(2)}deg)`;
      const dx = pointer.x - (upBox.left + upBox.width / 2), dy = pointer.y - (upBox.top + upBox.height / 2);
      const pull = clamp(1 - Math.hypot(dx, dy) / 120);
      up.style.transform = `translate(${(dx * pull * .35).toFixed(1)}px,${(dy * pull * .35).toFixed(1)}px)`;
    } else {
      mark.style.transform = '';
      up.style.transform = '';
    }
    if (moving || wave >= 0) request();
  }

  footer.addEventListener('pointermove', event => {
    const box = footer.getBoundingClientRect();
    footer.style.setProperty('--mx', `${event.clientX - box.left}px`);
    footer.style.setProperty('--my', `${event.clientY - box.top}px`);
    footer.classList.add('lit');
    if (event.pointerType === 'mouse') { pointer.x = event.clientX; pointer.y = event.clientY; pointer.active = true; }
    request();
  });
  footer.addEventListener('pointerleave', () => { footer.classList.remove('lit'); pointer.active = false; request(); });

  // Tap or click a letter: it hops, the logo's light pulse races, and a wave follows.
  letters.forEach((el, i) => {
    el.addEventListener('click', () => {
      el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop');
      bus.emit('pulse');
      if (!reduced()) { wave = i; waveStart = performance.now() - i * 90; request(); }
    });
    el.addEventListener('animationend', () => el.classList.remove('hop'));
  });
  mark.addEventListener('click', () => bus.emit('pulse'));

  // Gliding highlight inside each link column, like the header navigation.
  $$('.footer-col', footer).forEach(col => {
    const glider = $('.col-glider', col);
    $$('.footer-link', col).forEach(link => {
      const glide = () => {
        glider.style.transform = `translateY(${link.offsetTop - 4}px)`;
        glider.style.height = `${link.offsetHeight + 8}px`;
        glider.style.width = `${link.offsetWidth + 24}px`;
        glider.classList.add('show');
      };
      link.addEventListener('pointerenter', glide);
      link.addEventListener('focus', glide);
      link.addEventListener('blur', () => glider.classList.remove('show'));
    });
    col.addEventListener('pointerleave', () => glider.classList.remove('show'));
  });

  // While the footer is on screen and nobody is pointing at it, the letters breathe on their own.
  whenVisible(footer, on => { visible = on; request(); }, .15);
  setInterval(() => {
    if (!visible || pointer.active || reduced() || document.hidden) return;
    wave = 0; waveStart = performance.now(); request();
  }, 4200);
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request, { passive: true });
  document.fonts?.ready.then(request);
  request();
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
[Use the reproduction skill](../skills/fx-372dfb4c1ee1/SKILL.md).
