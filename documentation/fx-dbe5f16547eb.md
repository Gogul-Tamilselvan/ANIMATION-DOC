# LED tower turn and synchronized screen swap

ID: fx-dbe5f16547eb

## Visual preview
[Open the original live scene](/p/-paradise-main/). Trigger: Pointer interaction; see the original event handlers. Target: #billboard. Status: target animation API observed.

## Description
Real CSS boxes alternate yaw -40/-62 on hold/turn/settle rhythm; all screens crossfade to a new content set during each turn. Pointer adds up to four degrees; offscreen/tab-hidden pauses.

Record type: motion / transition. Category: Pointer & physics / Cursor & pointer.

## Original source and attribution
[-paradise-main/src/components/site/Billboard.jsx:34](../source-references/-paradise-main/src/components/site/Billboard.jsx) (through line 128). Original project metadata and licensing files are retained in source-references/-paradise-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, requestAnimationFrame, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/-paradise-main/ on the library server. To reuse the exact scene in another site, copy public/projects/-paradise-main, source-references/-paradise-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "next": "16.3.6",
  "react": "19.3.0",
  "react-dom": "19.3.0"
}
```

## Animation breakdown
1. Real CSS boxes alternate yaw -40/-62 on hold/turn/settle rhythm; all screens crossfade to a new content set during each turn. Pointer adds up to four degrees; offscreen/tab-hidden pauses.

Source conditions: []
Related files: src/components/site/Billboard.module.css, src/lib/motion.js

## Reusable implementation
[Context player](../animations/pointer-physics/fx-dbe5f16547eb/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-dbe5f16547eb/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
export default function Billboard({ sets, className = "" }) {
  const [turn, setTurn] = useState(0); // number of turns taken
  const sceneRef = useRef(null);
  const rigRef = useRef(null);

  // HOLD → TURN → SETTLE → HOLD — only while visible.
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let onScreen = false;
    let started = false;
    const cycle = (MOTION.cubeHold + MOTION.cubeRotate) * 1000;
    const tick = () => {
      setTurn((t) => t + 1);
      timer = window.setTimeout(tick, cycle);
    };
    const run = () => {
      clearTimeout(timer);
      if (!onScreen || document.hidden) return;
      // First turn once the entrance has settled; afterwards a normal hold.
      timer = window.setTimeout(tick, started ? MOTION.cubeHold * 1000 : (MOTION.hero.cube[1] + MOTION.cubeHold) * 1000);
      started = true;
    };
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      run();
    });
    io.observe(scene);
    document.addEventListener("visibilitychange", run);
    return () => {
      clearTimeout(timer);
      io.disconnect();
      document.removeEventListener("visibilitychange", run);
    };
  }, []);

  useEffect(() => {
    const rig = rigRef.current;
    if (!rig) return;
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const max = MOTION.cubePointer / 2;
        rig.style.setProperty("--py", `${(((e.clientX / window.innerWidth) * 2 - 1) * max).toFixed(2)}deg`);
        rig.style.setProperty("--px", `${(-((e.clientY / window.innerHeight) * 2 - 1) * max).toFixed(2)}deg`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const ry = MOTION.billboardYaw[turn % 2];
  const active = turn % sets.length; // the frame every screen fades to
  const lit = (deg) => (0.04 + 0.55 * (1 - Math.max(0, Math.cos((deg * Math.PI) / 180)))).toFixed(3);

  // One layer per set on every screen; only the active one is opaque.
  const layers = (render) =>
    sets.map((set, i) => (
      <div key={i} className={styles.layer} style={{ opacity: i === active ? 1 : 0 }} aria-hidden={i !== active || undefined}>
        {render(set)}
      </div>
    ));
  const keyFront = (box) => layers((set) => <KeyScreen box={box} image={set.front} />);

  return (
    <div
      ref={sceneRef}
      className={`${styles.scene} ${className}`}
      style={{ "--rot": `${MOTION.cubeRotate}s`, "--sf": lit(ry), "--sr": lit(ry + 90) }}
    >
      <div className={styles.glow} aria-hidden="true" />
      <div ref={rigRef} className={styles.rig}>
        <div className={styles.tower} style={{ "--ry": `${ry}deg`, "--tilt": `${MOTION.cubeTilt}deg` }}>
          <Box g={A} front={keyFront(A)} right={layers((s) => <Stack panels={s.sideTop} />)} />
          <Box g={B} front={keyFront(B)} right={layers((s) => <Stack panels={s.sideMid} />)} />
          <Box g={B2} front={keyFront(B2)} right={layers((s) => <Stack panels={s.sideMid.slice(-1)} />)} />
          <Box
            g={C}
            front={layers((s) => <Screen {...s.strip} pos={s.strip.pos || "50% 60%"} />)}
            right={layers((s) => <Screen {...s.sideBottom} />)}
          />
          <Box g={T} front={<div className={styles.black} />} right={layers((s) => <Words words={s.words} />)} />
        </div>
      </div>
    </div>
  );
}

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

Next server behavior uses a browser adapter; Declared next/font/google families, weights, styles and CSS variables are restored from local licensed Fontsource files. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-dbe5f16547eb/SKILL.md).
