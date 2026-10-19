"use client";

import { useEffect, useImperativeHandle, useRef } from "react";
import styles from "./Hero.module.css";

/**
 * Atmosphere
 * ──────────
 * Dust motes and drifting smoke on ONE canvas (no DOM particles).
 * It has no loop of its own: the Hero's single rAF engine calls
 * `render(dt, frame)` so everything on screen shares one clock.
 *
 * Depth: every mote has a z (0.15–1). Near motes are bigger, brighter,
 * move more with the mouse, and rush past faster when you scroll — so
 * scrolling feels like travelling THROUGH the air of the film.
 */
export default function Atmosphere({ ref }) {
  const canvasRef = useRef(null);
  const sys = useRef(null);

  useImperativeHandle(ref, () => ({ render: (dt, f) => sys.current?.render(dt, f) }), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: true });
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = matchMedia("(max-width: 767px)").matches;

    const mote = sprite(64, [
      [0, "rgba(255,232,190,1)"],
      [0.22, "rgba(236,196,130,0.55)"],
      [1, "rgba(200,150,80,0)"],
    ]);
    const smoke = smokeSprite(512);

    let W = 0, H = 0, dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.5);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const rand = (a, b) => a + Math.random() * (b - a);
    const N = reduce ? 24 : small ? 42 : 90;
    const motes = Array.from({ length: N }, () => {
      const z = Math.pow(Math.random(), 1.6) * 0.85 + 0.15;
      return { x: Math.random(), y: Math.random(), z, r: rand(0.6, 1.6), ph: rand(0, 6.28), f: rand(0.2, 0.7), a: rand(0.35, 1) };
    });
    const puffs = Array.from({ length: small ? 3 : 5 }, (_, i) => ({
      x: rand(-0.1, 1.1), y: rand(0.25, 0.95), s: rand(0.7, 1.4), rot: rand(0, 6.28),
      vr: rand(-0.03, 0.03), vx: rand(0.004, 0.012) * (i % 2 ? 1 : -1), a: rand(0.5, 1),
    }));

    let time = 0;
    sys.current = {
      render(dt, { mx, my, vel, dust, haze }) {
        time += reduce ? 0 : dt;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        ctx.globalCompositeOperation = "lighter";

        // Smoke — huge, slow, barely there.
        if (haze > 0.01) {
          const S = Math.max(W, H) * 0.75;
          for (const p of puffs) {
            p.x += p.vx * dt;
            p.rot += p.vr * dt;
            if (p.x > 1.3) p.x = -0.3;
            if (p.x < -0.3) p.x = 1.3;
            const px = p.x * W + mx * 6;
            const py = p.y * H + my * 4 + Math.sin(time * 0.1 + p.rot) * 12;
            ctx.save();
            ctx.globalAlpha = 0.09 * haze * p.a;
            ctx.translate(px, py);
            ctx.rotate(p.rot);
            ctx.drawImage(smoke, (-S * p.s) / 2, (-S * p.s) / 2, S * p.s, S * p.s);
            ctx.restore();
          }
        }

        // Dust — depth-sorted by nature of the z distribution.
        if (dust > 0.01) {
          for (const m of motes) {
            m.y -= (0.006 + m.z * 0.01) * dt + vel * m.z * 0.9 * dt;
            m.x += Math.sin(time * m.f + m.ph) * 0.0025 * dt;
            if (m.y < -0.05) { m.y = 1.05; m.x = Math.random(); }
            if (m.y > 1.05) { m.y = -0.05; m.x = Math.random(); }
            const tw = 0.55 + 0.45 * Math.sin(time * (m.f * 2.2) + m.ph);
            const size = (1.5 + m.z * 5.5) * m.r;
            const x = m.x * W + mx * m.z * 14;
            const y = m.y * H + my * m.z * 9;
            // Streak slightly along scroll velocity — motion blur for free.
            const stretch = 1 + Math.min(4, Math.abs(vel) * m.z * 26);
            ctx.globalAlpha = dust * m.a * tw * (0.25 + m.z * 0.75);
            ctx.drawImage(mote, x - size, y - size * stretch, size * 2, size * 2 * stretch);
          }
        }
        ctx.globalAlpha = 1;
      },
    };

    return () => {
      ro.disconnect();
      sys.current = null;
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.atmosphere} aria-hidden="true" />;
}

function sprite(size, stops) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [o, col] of stops) grd.addColorStop(o, col);
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  return c;
}

/** A cloud built from many soft radial blobs — no canvas filters needed. */
function smokeSprite(size) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  for (let i = 0; i < 46; i++) {
    const a = Math.random() * Math.PI * 2;
    const d = Math.pow(Math.random(), 0.7) * size * 0.28;
    const x = size / 2 + Math.cos(a) * d * 1.3;
    const y = size / 2 + Math.sin(a) * d * 0.7;
    const r = size * (0.08 + Math.random() * 0.16);
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, "rgba(214,196,168,0.16)");
    grd.addColorStop(1, "rgba(214,196,168,0)");
    g.fillStyle = grd;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return c;
}
