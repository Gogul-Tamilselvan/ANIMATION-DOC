"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import { FRAMES, MEDIA } from "@/lib/hero-config";

export type HeroCanvasHandle = {
  /** Paint a 1-indexed frame, cover-fit to the viewport. */
  draw: (index: number) => void;
  /** Repaint the last frame (after a resize). */
  redraw: () => void;
};

type Props = {
  /** Ref holding the preloaded frame images (index 0 => frame 1). */
  imagesRef: React.RefObject<HTMLImageElement[] | null>;
  /** Mobile / reduced-motion path renders a plain looping video instead. */
  useVideoFallback: boolean;
  className?: string;
};

/**
 * The cinematic centrepiece. On desktop it paints the scroll-scrubbed frame
 * sequence onto a DPR-aware canvas with a "cover" fit so the ultrawide footage
 * fills any viewport. On mobile / reduced-motion it degrades to a muted,
 * autoplaying `<video>` so we never ship 13MB of frames to a phone.
 *
 * Drawing is imperative (via ref) so the parent's single ScrollTrigger can
 * drive it without React re-renders on every frame.
 */
const HeroCanvas = forwardRef<HeroCanvasHandle, Props>(function HeroCanvas(
  { imagesRef, useVideoFallback, className },
  ref,
) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const sizeRef = useRef({ w: 0, h: 0 });
  const lastIndex = useRef<number>(FRAMES.first);

  const drawIndex = (index: number) => {
    const ctx = ctxRef.current;
    const imgs = imagesRef.current;
    if (!ctx || !imgs) return;

    const i = Math.max(FRAMES.first, Math.min(FRAMES.count, Math.round(index)));
    lastIndex.current = i;

    // Draw the nearest loaded frame so the scrub stays responsive while frames
    // are still streaming in (progressive loading).
    let img = imgs[i - FRAMES.first];
    if (!img || !img.complete || img.naturalWidth === 0) {
      let found: HTMLImageElement | null = null;
      for (let r = 1; r < FRAMES.count; r += 1) {
        const a = imgs[i - FRAMES.first - r];
        if (a && a.complete && a.naturalWidth) { found = a; break; }
        const b = imgs[i - FRAMES.first + r];
        if (b && b.complete && b.naturalWidth) { found = b; break; }
      }
      if (!found) return;
      img = found;
    }

    const { w, h } = sizeRef.current;
    // Cover fit: fill the shorter axis, centre-crop the overflow.
    const imgAspect = FRAMES.aspect;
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
    const dy = (h - dh) / 2;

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
        src={MEDIA.mp4}
        poster={MEDIA.poster}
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
});

export default HeroCanvas;
