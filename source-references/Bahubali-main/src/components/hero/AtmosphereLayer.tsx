"use client";

import { forwardRef, useEffect, useRef } from "react";

type Props = {
  className?: string;
  /** When false (reduced motion) we render a single static frame. */
  animate?: boolean;
};

const PARTICLE_COUNT = 72;
const rand = (a: number, b: number) => a + Math.random() * (b - a);

/**
 * The living atmosphere: volumetric blue god-rays, a divine overhead glow,
 * drifting fog and a canvas field of slow-rising luminous dust — all layered
 * with a cinematic vignette and film grain.
 *
 * The CSS layers (rays/glow/fog/vignette/grain) animate on the compositor via
 * transform/opacity only. The particle field runs a lightweight rAF loop with
 * additive blending and a gentle pointer parallax so the scene subtly breathes
 * around the cursor. Everything stays slow, soft and continuous.
 */
const AtmosphereLayer = forwardRef<HTMLDivElement, Props>(function AtmosphereLayer(
  { className, animate = true },
  ref,
) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;

    type Particle = {
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      a: number;
      hue: number;
      tw: number;
      twSpeed: number;
    };
    let particles: Particle[] = [];

    const build = () => {
      particles = Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: rand(0.4, 2.4),
        vx: rand(-2, 2),
        vy: rand(-6, -18), // drift upward
        a: rand(0.04, 0.5),
        hue: rand(200, 216), // deep blue → cyan
        tw: rand(0, Math.PI * 2),
        twSpeed: rand(0.3, 1.1),
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particles.length === 0) build();
    };

    // Pointer parallax (eased).
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.tx = e.clientX - w / 2;
      pointer.ty = e.clientY - h / 2;
    };

    const render = (dt: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (const p of particles) {
        if (dt > 0) {
          p.y += p.vy * dt;
          p.x += p.vx * dt;
          p.tw += p.twSpeed * dt;
          if (p.y < -12) {
            p.y = h + 12;
            p.x = Math.random() * w;
          }
          if (p.x < -12) p.x = w + 12;
          else if (p.x > w + 12) p.x = -12;
        }

        const twinkle = 0.55 + 0.45 * Math.sin(p.tw);
        const depth = p.r; // bigger motes react more to parallax
        const px = p.x + pointer.x * 0.015 * depth;
        const py = p.y + pointer.y * 0.015 * depth;
        const radius = p.r * 6;

        const g = ctx.createRadialGradient(px, py, 0, px, py, radius);
        g.addColorStop(0, `hsla(${p.hue}, 100%, 82%, ${p.a * twinkle})`);
        g.addColorStop(1, `hsla(${p.hue}, 100%, 60%, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
    };

    resize();
    window.addEventListener("resize", resize);

    // Pause the particle render while the section is off-screen (perf).
    let visible = true;
    const io = new IntersectionObserver(
      (entries) => { visible = entries[0].isIntersecting; },
      { rootMargin: "20% 0px" },
    );
    io.observe(canvas);

    if (animate) {
      window.addEventListener("pointermove", onMove);
      let last = performance.now();
      const loop = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (visible) render(dt);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    } else {
      render(0); // one static frame
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [animate]);

  return (
    <div ref={ref} className={className} aria-hidden="true">
      <div className="atmo-rays" />
      <div className="atmo-glow" />
      <canvas ref={canvasRef} className="atmo-canvas" />
      <div className="atmo-fog" />
      <div className="atmo-vignette" />
      <div className="atmo-grain" />
    </div>
  );
});

export default AtmosphereLayer;
