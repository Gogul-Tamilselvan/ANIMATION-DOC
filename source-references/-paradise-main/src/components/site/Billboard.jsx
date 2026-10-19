"use client";

import { useEffect, useRef, useState } from "react";
import { MOTION } from "@/lib/motion";
import styles from "./Billboard.module.css";

/**
 * Billboard — the concept's LED tower: a stack of offset screen modules
 * built as real CSS 3D boxes. All geometry is in units of --u (the width of
 * the front face); the camera sits low, close to the front-right corner.
 *
 *   A   upper front module (the key image, top half)
 *   B   middle module — sticks out to the left and slightly forward
 *   B2  inset panel on B, a little proud of it (the visible seam)
 *   C   base module — full width
 *   T   black box protruding from the right side (the words)
 *
 * Motion: HOLD → TURN → SETTLE → HOLD, swaying between two angles. Every
 * turn fades ALL the screens to the next content set, so the tower lands on
 * a new frame each time. The rhythm only runs while the billboard is on
 * screen and the tab is visible; static with reduced motion; ±cubePointer°
 * pointer parallax on desktop only.
 */

const IMG_REGION = { x: 0, y: 0, w: 1, h: 1.3 }; // where the key image is mapped (u)

// [x, y, z, w, h, d] in u. z is the front plane (+ = toward the camera).
const A = [0.12, 0, 0, 0.88, 0.8, 0.52];
const B = [0, 0.5, 0.035, 1, 0.8, 0.52];
const B2 = [0.47, 0.76, 0.065, 0.53, 0.54, 0.5];
const C = [0, 1.3, 0, 1.02, 0.26, 0.52];
const T = [1, 0.34, -0.04, 0.09, 0.44, 0.26];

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

/** A 3D box: front, right, left, back, top, bottom. */
function Box({ g: [x, y, z, w, h, d], front, right }) {
  const u = (n) => `calc(var(--u) * ${n})`;
  return (
    <div className={styles.box} style={{ left: u(x), top: u(y), width: u(w), height: u(h), transform: `translateZ(${u(z)})` }}>
      <div className={`${styles.face} ${styles.front}`}>
        {front}
        <span className={styles.led} />
        <span className={styles.shade} style={{ opacity: "var(--sf)" }} />
      </div>
      <div className={`${styles.face} ${styles.right}`} style={{ width: u(d) }}>
        {right}
        <span className={styles.led} />
        <span className={styles.shade} style={{ opacity: "var(--sr)" }} />
      </div>
      <div className={`${styles.face} ${styles.left}`} style={{ width: u(d), left: u(-d) }} />
      <div className={`${styles.face} ${styles.back}`} style={{ transform: `translateZ(${u(-d)}) rotateY(180deg)` }} />
      <div className={`${styles.face} ${styles.top}`} style={{ height: u(d), top: u(-d) }} />
      <div className={`${styles.face} ${styles.bottom}`} style={{ height: u(d) }} />
    </div>
  );
}

/** The key image, mapped across the whole front region so the modules line
 *  up into one picture ("cover" fit, anchored on the image's focal point). */
function KeyScreen({ box: [x, y], image: im }) {
  const R = IMG_REGION;
  const [fx, fy] = (im.pos || "50% 50%").split(" ").map((v) => parseFloat(v) / 100);
  const ia = im.w / im.h;
  const ra = R.w / R.h;
  const z = im.zoom || 1; // >1 crops tighter around the focal point
  const bw = (ia > ra ? R.h * ia : R.w) * z;
  const bh = (ia > ra ? R.h : R.w / ia) * z;
  const ox = (bw - R.w) * fx;
  const oy = (bh - R.h) * fy;
  return (
    <div
      className={styles.key}
      role="img"
      aria-label={im.alt}
      style={{
        backgroundImage: `url(${im.src})`,
        backgroundSize: `calc(var(--u) * ${bw.toFixed(4)}) calc(var(--u) * ${bh.toFixed(4)})`,
        backgroundPosition: `calc(var(--u) * ${(-(x - R.x) - ox).toFixed(4)}) calc(var(--u) * ${(-(y - R.y) - oy).toFixed(4)})`,
      }}
    />
  );
}

function Screen({ image, tone, pos, script }) {
  return (
    <div className={`${styles.screen} ${tone ? styles[tone] : ""}`}>
      <img src={image.src} width={image.w} height={image.h} alt="" style={{ objectPosition: pos }} decoding="async" draggable={false} />
      {script && (
        <span className={styles.script} aria-hidden="true">
          {script.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </span>
      )}
    </div>
  );
}

function Stack({ panels }) {
  return (
    <div className={styles.stack}>
      {panels.map((p, i) => (
        <div key={i} className={styles.cell} style={{ flexGrow: p.h }}>
          {p.dark ? <div className={styles.grit} /> : <Screen {...p} />}
        </div>
      ))}
    </div>
  );
}

function Words({ words }) {
  return (
    <div className={styles.words} aria-label={words.join(" ")}>
      {words.map((w, i) => (
        <span key={i}>{w}</span>
      ))}
    </div>
  );
}
