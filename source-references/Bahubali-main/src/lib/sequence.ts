/**
 * Generic frame-sequence utilities shared by any scroll-scrubbed section.
 * (Phase 1's hero predates this and keeps its own copy; Phase 2+ use these.)
 */

export type SequenceConfig = {
  count: number;
  first: number;
  width: number;
  height: number;
  aspect: number;
  /** Resolve the public URL for a 1-indexed frame. */
  src: (i: number) => string;
};

/** Build a sequence descriptor for frames stored as `${dir}/frame_0001.webp`. */
export function makeSequence(
  dir: string,
  count: number,
  width = 1920,
  height = 886,
  first = 1,
): SequenceConfig {
  return {
    count,
    first,
    width,
    height,
    aspect: width / height,
    src: (i) => `${dir}/frame_${String(i).padStart(4, "0")}.webp`,
  };
}

export type SequencePreload = {
  images: HTMLImageElement[];
  promise: Promise<HTMLImageElement[]>;
  cancel: () => void;
};

/**
 * Eagerly load a whole sequence into memory for hitch-free scrubbing. Progress
 * is reported on both load and error so one bad frame can never stall it.
 */
export function preloadSequence(
  seq: SequenceConfig,
  onProgress?: (p: number) => void,
): SequencePreload {
  const { count, first, src } = seq;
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
