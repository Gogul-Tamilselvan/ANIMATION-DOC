"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import type { SequenceConfig } from "@/lib/sequence";

export type FrameSequenceHandle = {
  /** Paint a 1-indexed frame, cover-fit to the viewport. */
  draw: (index: number) => void;
  /** Repaint the last frame (after a resize). */
  redraw: () => void;
};

type Props = {
  sequence: SequenceConfig;
  imagesRef: React.RefObject<HTMLImageElement[] | null>;
  useVideoFallback: boolean;
  fallbackMp4: string;
  poster: string;
  className?: string;
  /** Vertical crop bias for cover-fit, 0 (top) → 1 (bottom). Default centre. */
  focalY?: number;
};

/**
 * Config-driven twin of the hero canvas: paints a scroll-scrubbed frame
 * sequence with DPR-aware cover-fit, or degrades to a looping muted video on
 * mobile / reduced-motion. Drawing is imperative so one ScrollTrigger can drive
 * it without React re-renders.
 */
const FrameSequenceCanvas = forwardRef<FrameSequenceHandle, Props>(
  function FrameSequenceCanvas(
    { sequence, imagesRef, useVideoFallback, fallbackMp4, poster, className, focalY = 0.5 },
    ref,
  ) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
    const sizeRef = useRef({ w: 0, h: 0 });
    const lastIndex = useRef<number>(sequence.first);

    const drawIndex = (index: number) => {
      const ctx = ctxRef.current;
      const imgs = imagesRef.current;
      if (!ctx || !imgs) return;

      const i = Math.max(
        sequence.first,
        Math.min(sequence.count, Math.round(index)),
      );
      lastIndex.current = i;

      // Draw the nearest loaded frame so the scrub stays responsive while frames
      // are still streaming in (progressive loading).
      let img = imgs[i - sequence.first];
      if (!img || !img.complete || img.naturalWidth === 0) {
        let found: HTMLImageElement | null = null;
        for (let r = 1; r < sequence.count; r += 1) {
          const a = imgs[i - sequence.first - r];
          if (a && a.complete && a.naturalWidth) { found = a; break; }
          const b = imgs[i - sequence.first + r];
          if (b && b.complete && b.naturalWidth) { found = b; break; }
        }
        if (!found) return;
        img = found;
      }

      const { w, h } = sizeRef.current;
      const imgAspect = sequence.aspect;
      const canvasAspect = w / h;
      let dw: number;
      let dh: number;
      if (canvasAspect > imgAspect) {
        dw = w;
        dh = w / imgAspect;
      } else {
        dh = h;
        dw = h * imgAspect;
      }
      const dx = (w - dw) / 2;
      const dy = (h - dh) * focalY;

      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    useImperativeHandle(
      ref,
      () => ({
        draw: drawIndex,
        redraw: () => drawIndex(lastIndex.current),
      }),
      [],
    );

    useEffect(() => {
      if (useVideoFallback) return;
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
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          ctxRef.current = ctx;
        }
        drawIndex(lastIndex.current);
      };

      resize();
      let raf = 0;
      const onResize = () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(resize);
      };
      window.addEventListener("resize", onResize);
      return () => {
        window.removeEventListener("resize", onResize);
        cancelAnimationFrame(raf);
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [useVideoFallback]);

    if (useVideoFallback) {
      return (
        <video
          className={className}
          src={fallbackMp4}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      );
    }

    return (
      <canvas
        ref={canvasRef}
        className={className}
        style={{ width: "100%", height: "100%", display: "block" }}
      />
    );
  },
);

export default FrameSequenceCanvas;
