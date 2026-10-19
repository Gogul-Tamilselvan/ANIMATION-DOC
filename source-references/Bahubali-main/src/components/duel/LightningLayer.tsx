"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { gsap } from "@/lib/gsap";

export type LightningHandle = {
  /** Fire a lightning strike: bolt + branches + bloom flash. */
  strike: () => void;
};

type Segment = { x1: number; y1: number; x2: number; y2: number };

/** Recursive midpoint displacement — a jagged bolt with occasional branches. */
function makeBolt(x1: number, y1: number, x2: number, y2: number, offset: number): Segment[] {
  let segs: Segment[] = [{ x1, y1, x2, y2 }];
  let off = offset;
  for (let gen = 0; gen < 7; gen += 1) {
    const next: Segment[] = [];
    for (const s of segs) {
      const mx = (s.x1 + s.x2) / 2;
      const my = (s.y1 + s.y2) / 2;
      // perpendicular unit vector
      let nx = -(s.y2 - s.y1);
      let ny = s.x2 - s.x1;
      const len = Math.hypot(nx, ny) || 1;
      nx /= len;
      ny /= len;
      const disp = (Math.random() - 0.5) * off;
      const px = mx + nx * disp;
      const py = my + ny * disp;
      next.push({ x1: s.x1, y1: s.y1, x2: px, y2: py });
      next.push({ x1: px, y1: py, x2: s.x2, y2: s.y2 });
      if (gen > 2 && Math.random() < 0.16) {
        const bx = px + (px - s.x1) * (0.6 + Math.random());
        const by = py + (py - s.y1) * (0.6 + Math.random());
        next.push({ x1: px, y1: py, x2: bx, y2: by });
      }
    }
    segs = next;
    off *= 0.55;
  }
  return segs;
}

/**
 * The lightning reveal. A full-screen canvas draws a glowing blue bolt (wide
 * bloom → bright core) with a couple of flicker redraws, while a bloom flash
 * and lens-flare wash the screen. Self-contained; the duel just calls strike().
 */
const LightningLayer = forwardRef<LightningHandle, { className?: string }>(
  function LightningLayer({ className }, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const flashRef = useRef<HTMLDivElement | null>(null);
    const flareRef = useRef<HTMLDivElement | null>(null);
    const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
    const sizeRef = useRef({ w: 0, h: 0 });

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        sizeRef.current = { w, h };
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctxRef.current = ctx;
        }
      };
      resize();
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }, []);

    useImperativeHandle(ref, () => ({
      strike: () => {
        const ctx = ctxRef.current;
        const canvas = canvasRef.current;
        if (!ctx || !canvas) return;
        const { w, h } = sizeRef.current;

        const drawBolt = () => {
          ctx.clearRect(0, 0, w, h);
          ctx.globalCompositeOperation = "lighter";
          const segs = makeBolt(
            w * (0.32 + Math.random() * 0.36),
            -20,
            w * (0.36 + Math.random() * 0.28),
            h * (0.72 + Math.random() * 0.34),
            w * 0.17,
          );
          const pass = (width: number, color: string, blur: number) => {
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.strokeStyle = color;
            ctx.lineWidth = width;
            ctx.shadowColor = "#8fc6ff";
            ctx.shadowBlur = blur;
            ctx.beginPath();
            for (const s of segs) {
              ctx.moveTo(s.x1, s.y1);
              ctx.lineTo(s.x2, s.y2);
            }
            ctx.stroke();
          };
          pass(9, "rgba(70,140,255,0.20)", 42);
          pass(4, "rgba(150,195,255,0.5)", 24);
          pass(1.6, "rgba(235,246,255,0.95)", 10);
          ctx.shadowBlur = 0;
          ctx.globalCompositeOperation = "source-over";
        };

        gsap.killTweensOf(canvas);
        gsap.set(canvas, { opacity: 1 });
        drawBolt();
        window.setTimeout(drawBolt, 55);
        window.setTimeout(drawBolt, 120);
        gsap.to(canvas, {
          opacity: 0,
          duration: 0.5,
          ease: "power2.in",
          onComplete: () => ctx.clearRect(0, 0, w, h),
        });

        if (flashRef.current) {
          gsap.killTweensOf(flashRef.current);
          gsap.fromTo(
            flashRef.current,
            { opacity: 0 },
            {
              opacity: 0.92,
              duration: 0.05,
              ease: "power1.out",
              onComplete: () =>
                gsap.to(flashRef.current, { opacity: 0, duration: 0.55, ease: "power2.in" }),
            },
          );
        }
        if (flareRef.current) {
          gsap.killTweensOf(flareRef.current);
          gsap.fromTo(
            flareRef.current,
            { opacity: 0, scaleX: 0.6 },
            {
              opacity: 0.8,
              scaleX: 1,
              duration: 0.08,
              ease: "power1.out",
              onComplete: () =>
                gsap.to(flareRef.current, { opacity: 0, duration: 0.6, ease: "power2.in" }),
            },
          );
        }
      },
    }));

    return (
      <div className={className} aria-hidden="true">
        <canvas ref={canvasRef} className="lightning-canvas" />
        <div ref={flashRef} className="lightning-flash" />
        <div ref={flareRef} className="lightning-flare" />
      </div>
    );
  },
);

export default LightningLayer;
