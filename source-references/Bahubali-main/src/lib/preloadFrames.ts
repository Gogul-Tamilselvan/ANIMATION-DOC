import { FRAMES } from "./hero-config";

export type FramePreload = {
  /** Decoded frame images, index 0 => frame 1. */
  images: HTMLImageElement[];
  /** Resolves once every frame has loaded (or errored — we never stall). */
  promise: Promise<HTMLImageElement[]>;
  /** Abort further progress callbacks / resolution. */
  cancel: () => void;
};

/**
 * Eagerly loads the entire frame sequence into memory so the scroll-scrub is
 * hitch-free. Progress is reported continuously (0 → 1) to drive the loader.
 *
 * We report progress on both load and error so a single bad frame can never
 * freeze the experience behind the black screen.
 */
export function preloadFrames(onProgress?: (p: number) => void): FramePreload {
  const { count, first, src } = FRAMES;
  const images: HTMLImageElement[] = new Array(count);
  let loaded = 0;
  let cancelled = false;

  const promise = new Promise<HTMLImageElement[]>((resolve) => {
    const tick = () => {
      if (cancelled) return;
      loaded += 1;
      onProgress?.(loaded / count);
      if (loaded >= count) resolve(images);
    };

    for (let i = 0; i < count; i += 1) {
      const img = new Image();
      img.decoding = "async";
      img.onload = tick;
      img.onerror = tick;
      img.src = src(first + i);
      images[i] = img;
    }
  });

  return { images, promise, cancel: () => (cancelled = true) };
}
