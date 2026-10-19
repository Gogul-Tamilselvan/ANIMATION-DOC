# Twenty pulse cable journey

ID: fx-cc7c4eb3a0d5

## Visual preview
[Open the original live scene](/p/-Gireesh-Portfolio-master/). Trigger: Pointer interaction; see the original event handlers. Target: #journey. Status: target found · motion unverified.

## Description
Twenty wavy light cables (ten mobile) use additive shader pulses, 26 phase units, progress palette blue/orange/coral/purple/green, mouse sway and a white return after .9.

Record type: motion / transition. Category: WebGL & shaders / WebGL & shaders.

## Original source and attribution
[-Gireesh-Portfolio-master/components/sections/Journey/LightJourney.tsx:135](../source-references/-Gireesh-Portfolio-master/components/sections/Journey/LightJourney.tsx) (through line 381). Original project metadata and licensing files are retained in source-references/-Gireesh-Portfolio-master. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, GSAP, ScrollTrigger, Three.js, WebGL, Canvas 2D, GLSL, requestAnimationFrame, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/-Gireesh-Portfolio-master/ on the library server. To reuse the exact scene in another site, copy public/projects/-Gireesh-Portfolio-master, source-references/-Gireesh-Portfolio-master, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "gsap": "^3.15.0",
  "lenis": "^1.3.26",
  "next": "16.3.0",
  "react": "19.2.8",
  "react-dom": "19.2.8",
  "three": "^0.185.1"
}
```

## Animation breakdown
1. Twenty wavy light cables (ten mobile) use additive shader pulses, 26 phase units, progress palette blue/orange/coral/purple/green, mouse sway and a white return after .9.
2. const STEPS = 26;
3. scrub: 0.6,

Source conditions: []
Related files: components/sections/Journey/LightJourney.module.css

## Reusable implementation
[Context player](../animations/webgl-shaders/fx-cc7c4eb3a0d5/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/webgl-shaders/fx-cc7c4eb3a0d5/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
    /* ---------- cables ---------- */
    type Cable = {
      mat: THREE.ShaderMaterial;
      baseColor: THREE.Color;
      tmp: THREE.Color;
    };
    const cables: Cable[] = [];
    const geoms: THREE.BufferGeometry[] = [];

    for (let i = 0; i < CABLES; i++) {
      const angle = (i / CABLES) * Math.PI * 2 + (Math.random() - 0.5) * 0.18;
      const rBase = RADIUS * (0.86 + Math.random() * 0.34);
      const wPhase = Math.random() * Math.PI * 2;
      const wFreq = 1.6 + Math.random() * 1.6;

      const pts: THREE.Vector3[] = [];
      const STEPS = 26;
      for (let s = 0; s <= STEPS; s++) {
        const t = s / STEPS;
        const z = 1.4 - t * (DEPTH + 1.4);
        const wob = Math.sin(t * wFreq * Math.PI * 2 + wPhase) * WAVINESS * (0.25 + t);
        const r = rBase + wob * 0.4;
        const a = angle + wob * 0.22;
        pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r * 0.82, z));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const geo = new THREE.TubeGeometry(curve, compact ? 48 : 72, 0.016, 5, false);
      geoms.push(geo);

      const baseColor = paletteC[i % paletteC.length].clone();
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        uniforms: {
          uColor: { value: baseColor.clone() },
          uTravel: { value: 0 },
          uPhase: { value: Math.random() },
          uEnergy: { value: 0.3 },
          uMaster: { value: 1 },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      group.add(new THREE.Mesh(geo, mat));
      cables.push({ mat, baseColor, tmp: new THREE.Color() });
    }

    /* soft core at the vanishing point — the infinite end of the tunnel */
    const coreCanvas = document.createElement("canvas");
    coreCanvas.width = coreCanvas.height = 128;
    const cctx = coreCanvas.getContext("2d")!;
    const grad = cctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, "rgba(255,255,255,0.9)");
    grad.addColorStop(0.35, "rgba(255,255,255,0.28)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    cctx.fillStyle = grad;
    cctx.fillRect(0, 0, 128, 128);
    const coreTex = new THREE.CanvasTexture(coreCanvas);
    const coreMat = new THREE.SpriteMaterial({
      map: coreTex,
      color: new THREE.Color(PALETTE[0]),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.85,
    });
    const core = new THREE.Sprite(coreMat);
    core.position.set(0, 0, -DEPTH + 4);
    core.scale.setScalar(7);
    scene.add(core);

    /* ---------- sizing ---------- */
    const resize = () => {
      const w = Math.max(1, frame.clientWidth);
      const h = Math.max(1, frame.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      if (reduced) renderer.render(scene, camera);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(frame);
    resize();

    /* ---------- color mixing per progress ---------- */
    const mixed = new THREE.Color();
    const applyColors = (p: number) => {
      const x = gsap.utils.clamp(0, PALETTE.length - 1.001, p * (PALETTE.length - 1));
      const i0 = Math.floor(x);
      const f = x - i0;
      mixed.copy(paletteC[i0]).lerp(paletteC[i0 + 1], f);
      for (const c of cables) {
        /* controlled variance: 72% progression color, 28% the cable's own hue */
        (c.mat.uniforms.uColor.value as THREE.Color)
          .copy(mixed)
          .lerp(c.baseColor, 0.28);
      }
      coreMat.color.copy(mixed);
    };
    applyColors(0);

    /* ---------- reduced motion: calm static frame ---------- */
    if (reduced) {
      for (const c of cables) c.mat.uniforms.uTravel.value = 0.6;
      applyColors(0.4);
      renderer.render(scene, camera);
      return () => {
        ro.disconnect();
        geoms.forEach((g) => g.dispose());
        cables.forEach((c) => c.mat.dispose());
        coreTex.dispose();
        coreMat.dispose();
        renderer.dispose();
      };
    }

    /* ---------- journey state ---------- */
    let progress = 0;
    let travel = 0;
    let idle = 0;
    let mx = 0;
    let my = 0;

    const chapterEls = Array.from(rootEl.querySelectorAll<HTMLElement>(`.${styles.chapter}`));
    const tickEls = Array.from(rootEl.querySelectorAll<HTMLElement>(`.${styles.tick}`));
    const introEl = rootEl.querySelector<HTMLElement>(`.${styles.intro}`);
    const counterEl = rootEl.querySelector<HTMLElement>(`.${styles.counterNow}`);
    const narrative = rootEl.querySelector<HTMLElement>(`.${styles.overlay}`);
    const whiteout = rootEl.querySelector<HTMLElement>(`.${styles.whiteout}`);
    let shown = -1;

    const onPointerMove = (e: PointerEvent) => {
      const r = frame.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      my = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onPointerLeave = () => {
      mx = 0;
      my = 0;
    };
    frame.addEventListener("pointermove", onPointerMove);
    frame.addEventListener("pointerleave", onPointerLeave);

    let raf = 0;
    let last = 0;
    let running = false;

    const animate = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(animate);
      const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
      last = now;

      /* travel: progress-mapped + slow idle life, inertia-lerped */
      idle += dt * 0.35;
      const target = progress * TRAVEL_TOTAL + idle;
      travel += (target - travel) * 0.075;

      const energy = 0.3 + progress * 1.5; /* pulses intensify with depth */
      for (const c of cables) {
        c.mat.uniforms.uTravel.value = travel;
        c.mat.uniforms.uEnergy.value = energy;
      }

      /* exit: light peaks then dissolves into white */
      const rel = gsap.utils.clamp(0, 1, (progress - T_EXIT) / (1 - T_EXIT));
      const eased = rel * rel * (3 - 2 * rel);
      for (const c of cables) c.mat.uniforms.uMaster.value = 1 - eased;
      coreMat.opacity = 0.85 * (1 - eased) + 0.6 * eased;
      if (whiteout) whiteout.style.opacity = String(eased);
      /* the story dissolves with the tunnel — white text never gets
         stranded on the white exit */
      if (narrative) narrative.style.opacity = String(1 - eased);

      /* atmosphere: camera lean + slow sway */
      camera.position.x += (mx * 0.06 - camera.position.x) * 0.05;
      camera.position.y += (-my * 0.045 - camera.position.y) * 0.05;
      group.rotation.z = Math.sin(travel * 0.05) * 0.05 + mx * 0.02;

      applyColors(progress);
      renderer.render(scene, camera);
    };

    const startLoop = () => {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(animate);
    };
    const stopLoop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    /* ---------- the journey, held by its Scene ----------
       The Scene's sticky hold pins this section, so no `pin` here — this
       trigger only reads progress across the scene's runway. */
    const st = ScrollTrigger.create({
      ...sceneScrub(rootEl),
      scrub: 0.6,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        progress = self.progress;
        const p = self.progress;

        /* the section title hands over to chapter one */
        if (introEl) introEl.style.opacity = String(gsap.utils.clamp(0, 1, 1 - p / CH_START));

        /* one chapter at a time; -1 while the title still owns the frame */
        const idx =
          p < CH_START
            ? -1
            : Math.min(CHAPTERS.length - 1, Math.floor((p - CH_START) / CH_SPAN));

        if (idx !== shown) {
          shown = idx;
          /* class swap only — the stagger and crossfade are CSS, so the
             text never re-lays-out mid-scroll */
          chapterEls.forEach((el, i) => el.classList.toggle(styles.on, i === idx));
          tickEls.forEach((el, i) => el.classList.toggle(styles.tickOn, i <= idx));
          if (counterEl) {
            counterEl.textContent = String(Math.max(0, idx) + 1).padStart(2, "0");
          }
        }
      },
      onToggle: (self) => (self.isActive ? startLoop() : stopLoop()),
    });

    /* render while approaching too, so it's alive before the pin */
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) startLoop();
        else if (!st.isActive) stopLoop();
      },
      { rootMargin: "160px" }
    );
    io.observe(rootEl);

    return () => {
      stopLoop();
      st.kill();
      io.disconnect();
      ro.disconnect();
      frame.removeEventListener("pointermove", onPointerMove);
      frame.removeEventListener("pointerleave", onPointerLeave);
      geoms.forEach((g) => g.dispose());
```

## Customization
- `scrub: 0.6`

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.

Dynamic route requires parameters: app/work/[slug]/page.tsx
Next server behavior uses a browser adapter; Declared next/font/google families, weights, styles and CSS variables are restored from local licensed Fontsource files. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-cc7c4eb3a0d5/SKILL.md).
