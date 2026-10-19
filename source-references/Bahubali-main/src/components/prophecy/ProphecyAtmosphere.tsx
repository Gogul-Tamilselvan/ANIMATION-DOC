"use client";

import { forwardRef, useEffect, useRef } from "react";

type Props = { className?: string; animate?: boolean };

const rand = (a: number, b: number) => a + Math.random() * (b - a);

type Mote = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  a: number;
  hue: number;
  light: number;
  tw: number;
  tws: number;
};

/**
 * The calm, sacred atmosphere of the prophecy: slow blue spiritual motes and
 * drifting ash carried on a soft wind, over subtle volumetric rays, low fog and
 * a deep vignette. Almost-black and reverent — nothing here hurries.
 */
const ProphecyAtmosphere = forwardRef<HTMLDivElement, Props>(
  function ProphecyAtmosphere({ className, animate = true }, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let w = 0;
      let h = 0;
      let raf = 0;
      let motes: Mote[] = [];
      let wind = 0;

      const build = () => {
        const count = Math.round(Math.min(70, Math.max(38, (w * h) / 34000)));
        motes = Array.from({ length: count }, () => {
          const ash = Math.random() < 0.4;
          return {
            x: Math.random() * w,
            y: Math.random() * h,
            r: rand(0.4, ash ? 1.4 : 2),
            vx: rand(-4, 4),
            vy: ash ? rand(3, 10) : rand(-5, -14), // ash falls, spirit rises
            a: ash ? rand(0.03, 0.16) : rand(0.05, 0.42),
            hue: ash ? 210 : rand(200, 214),
            light: ash ? 58 : 76,
            tw: rand(0, Math.PI * 2),
            tws: rand(0.2, 0.7),
          };
        });
      };

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = canvas.clientWidth;
        h = canvas.clientHeight;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        build();
      };

      const render = (dt: number, t: number) => {
        wind = Math.sin(t * 0.12) * 10 + Math.sin(t * 0.05) * 6; // slow shifting wind
        ctx.clearRect(0, 0, w, h);
        ctx.globalCompositeOperation = "lighter";
        for (const p of motes) {
          if (dt > 0) {
            p.y += p.vy * dt;
            p.x += (p.vx + wind) * dt;
            p.tw += p.tws * dt;
            if (p.vy < 0 && p.y < -12) { p.y = h + 12; p.x = Math.random() * w; }
            else if (p.vy > 0 && p.y > h + 12) { p.y = -12; p.x = Math.random() * w; }
            if (p.x < -12) p.x = w + 12;
            else if (p.x > w + 12) p.x = -12;
          }
          const tw = 0.5 + 0.5 * Math.sin(p.tw);
          const radius = p.r * 6;
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
          g.addColorStop(0, `hsla(${p.hue}, 100%, ${p.light}%, ${p.a * tw})`);
          g.addColorStop(1, `hsla(${p.hue}, 100%, 60%, 0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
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
        let last = performance.now();
        const t0 = last;
        const loop = (now: number) => {
          const dt = Math.min(0.05, (now - last) / 1000);
          last = now;
          if (visible) render(dt, (now - t0) / 1000);
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
      } else {
        render(0, 0);
      }

      return () => {
        window.removeEventListener("resize", resize);
        io.disconnect();
        cancelAnimationFrame(raf);
      };
    }, [animate]);

    return (
      <div ref={ref} className={className} aria-hidden="true">
        <div className="patmo-rays" />
        <div className="patmo-glow" />
        <canvas ref={canvasRef} className="patmo-canvas" />
        <div className="patmo-fog" />
        <div className="patmo-vignette" />
      </div>
    );
  },
);

export default ProphecyAtmosphere;
