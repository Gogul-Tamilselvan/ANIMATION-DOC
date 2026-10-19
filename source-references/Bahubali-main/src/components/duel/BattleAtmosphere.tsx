"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

export type BattleAtmosphereHandle = {
  /** Emit a burst of sparks (e.g. on an impact). Position is 0..1 of viewport. */
  burst: (count?: number, nx?: number, ny?: number) => void;
};

type Props = {
  className?: string;
  animate?: boolean;
  /** Separate handle for imperative sparks (the forwarded ref is the DOM node). */
  controllerRef?: React.RefObject<BattleAtmosphereHandle | null>;
};

const rand = (a: number, b: number) => a + Math.random() * (b - a);

type Mote = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  a: number;
  hue: number;
  sat: number;
  light: number;
  tw: number;
  tws: number;
};
type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  r: number;
  hue: number;
};

/**
 * The heavier battle atmosphere: rising warm embers, cool blue energy motes,
 * slowly falling ash, plus impact-driven sparks — over CSS smoke, haze,
 * dramatic light rays and a deep vignette. Darker and more ominous than the
 * hero. The forwarded ref is the root element (for GSAP fades); `controllerRef`
 * exposes `burst()` so the duel can throw sparks on impacts.
 */
const BattleAtmosphere = forwardRef<HTMLDivElement, Props>(
  function BattleAtmosphere({ className, animate = true, controllerRef }, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const sparksRef = useRef<Spark[]>([]);
    const sizeRef = useRef({ w: 0, h: 0 });

    useImperativeHandle(
      controllerRef,
      () => ({
        burst: (count = 26, nx = 0.5, ny = 0.52) => {
          const { w, h } = sizeRef.current;
          const x = nx * w;
          const y = ny * h;
          const push = (hue: number, n: number, spdMin: number, spdMax: number) => {
            for (let i = 0; i < n; i += 1) {
              const ang = rand(0, Math.PI * 2);
              const spd = rand(spdMin, spdMax);
              sparksRef.current.push({
                x,
                y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - rand(20, 90),
                life: 0,
                max: rand(0.4, 1.1),
                r: rand(0.6, 2.2),
                hue,
              });
            }
          };
          push(rand(24, 46), count, 60, 420); // ember gold
          for (let i = 0; i < count * 0.3; i += 1) push(205, 1, 80, 360); // blue energy
          if (sparksRef.current.length > 600) {
            sparksRef.current.splice(0, sparksRef.current.length - 600);
          }
        },
      }),
      [],
    );

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let w = 0;
      let h = 0;
      let raf = 0;
      let motes: Mote[] = [];

      const build = () => {
        const count = Math.round(Math.min(90, Math.max(48, (w * h) / 26000)));
        motes = Array.from({ length: count }, () => {
          const kind = Math.random();
          if (kind < 0.5) {
            return { x: Math.random() * w, y: Math.random() * h, r: rand(0.5, 2.2), vx: rand(-6, 6), vy: rand(-10, -26), a: rand(0.05, 0.5), hue: rand(24, 42), sat: 100, light: 62, tw: rand(0, Math.PI * 2), tws: rand(0.4, 1.2) };
          }
          if (kind < 0.8) {
            return { x: Math.random() * w, y: Math.random() * h, r: rand(0.4, 1.8), vx: rand(-4, 4), vy: rand(-6, -16), a: rand(0.04, 0.4), hue: rand(200, 214), sat: 100, light: 74, tw: rand(0, Math.PI * 2), tws: rand(0.3, 1) };
          }
          return { x: Math.random() * w, y: Math.random() * h, r: rand(0.5, 1.6), vx: rand(-8, 8), vy: rand(6, 20), a: rand(0.04, 0.22), hue: 30, sat: 12, light: 60, tw: rand(0, Math.PI * 2), tws: rand(0.2, 0.7) };
        });
      };

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = canvas.clientWidth;
        h = canvas.clientHeight;
        sizeRef.current = { w, h };
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        build();
      };

      const render = (dt: number) => {
        ctx.clearRect(0, 0, w, h);
        ctx.globalCompositeOperation = "lighter";

        for (const p of motes) {
          if (dt > 0) {
            p.y += p.vy * dt;
            p.x += p.vx * dt;
            p.tw += p.tws * dt;
            if (p.vy < 0 && p.y < -12) {
              p.y = h + 12;
              p.x = Math.random() * w;
            } else if (p.vy > 0 && p.y > h + 12) {
              p.y = -12;
              p.x = Math.random() * w;
            }
            if (p.x < -12) p.x = w + 12;
            else if (p.x > w + 12) p.x = -12;
          }
          const tw = 0.5 + 0.5 * Math.sin(p.tw);
          const radius = p.r * 6;
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
          g.addColorStop(0, `hsla(${p.hue}, ${p.sat}%, ${p.light}%, ${p.a * tw})`);
          g.addColorStop(1, `hsla(${p.hue}, ${p.sat}%, ${p.light}%, 0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }

        const sparks = sparksRef.current;
        for (let i = sparks.length - 1; i >= 0; i -= 1) {
          const s = sparks[i];
          s.life += dt;
          if (s.life >= s.max) {
            sparks.splice(i, 1);
            continue;
          }
          s.vy += 260 * dt;
          s.vx *= 1 - 1.4 * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          const k = 1 - s.life / s.max;
          const radius = s.r * (1.5 + 2 * k);
          const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, radius);
          g.addColorStop(0, `hsla(${s.hue}, 100%, ${s.hue > 120 ? 78 : 66}%, ${0.9 * k})`);
          g.addColorStop(1, `hsla(${s.hue}, 100%, 60%, 0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(s.x, s.y, radius, 0, Math.PI * 2);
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
        const loop = (now: number) => {
          const dt = Math.min(0.05, (now - last) / 1000);
          last = now;
          if (visible) render(dt);
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
      } else {
        render(0);
      }

      return () => {
        window.removeEventListener("resize", resize);
        io.disconnect();
        cancelAnimationFrame(raf);
      };
    }, [animate]);

    return (
      <div ref={ref} className={className} aria-hidden="true">
        <div className="batmo-rays" />
        <canvas ref={canvasRef} className="batmo-canvas" />
        <div className="batmo-smoke" />
        <div className="batmo-haze" />
        <div className="batmo-vignette" />
      </div>
    );
  },
);

export default BattleAtmosphere;
