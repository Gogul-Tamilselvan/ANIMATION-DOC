"use client";

import { useEffect, useImperativeHandle, useRef } from "react";
import { MEDIA } from "@/content/film";
import styles from "./Hero.module.css";

/**
 * VideoController
 * ───────────────
 * Owns the <video> element and treats it as a TIMELINE.
 *
 * - The opening's engine plays it natively (the video is the clock);
 *   `seek(t)` can still hold an exact frame. No loop, no audio.
 * - The whole file is fetched into memory (with real byte progress for the
 *   loader) and handed to the element as a blob: URL. Every seek is then
 *   served from RAM — no network round-trips mid-scrub, no stalls.
 * - `seek(t)` quantises to frame boundaries and never stacks seeks: while the
 *   decoder is busy it only remembers the LATEST requested frame, and jumps
 *   there on `seeked`. Fast scrubbing therefore skips intermediate frames
 *   instead of building a backlog (which is what causes "rubber-band" lag).
 *
 * Imperative API (via ref): { seek(t), pause(), element, duration, ready }
 */
export default function VideoController({ ref, onProgress, onReady }) {
  const videoRef = useRef(null);
  const state = useRef({ ready: false, duration: 0, maxFrame: 0, target: 0, shown: -1 });
  const cb = useRef({ onProgress, onReady });
  cb.current = { onProgress, onReady };

  useImperativeHandle(
    ref,
    () => ({
      get element() {
        return videoRef.current;
      },
      get duration() {
        return state.current.duration;
      },
      get ready() {
        return state.current.ready;
      },
      seek(t) {
        const s = state.current;
        if (!s.ready) return;
        const v = videoRef.current;
        if (v && !v.paused) v.pause();
        s.target = Math.max(0, Math.min(s.maxFrame, Math.round(t * MEDIA.fps)));
        pump();
      },
      pause() {
        videoRef.current?.pause();
      },
    }),
    []
  );

  /** Apply the latest requested frame, unless the decoder is still busy. */
  function pump() {
    const v = videoRef.current;
    const s = state.current;
    if (!v || v.seeking || s.target === s.shown) return;
    s.shown = s.target;
    // Aim for the middle of the frame so rounding never lands on a boundary.
    v.currentTime = (s.target + 0.5) / MEDIA.fps;
  }

  useEffect(() => {
    const video = videoRef.current;
    const abort = new AbortController();
    const src = pickSource();
    let objectUrl = null;
    let fakeTimer = 0;

    const report = (x) => cb.current.onProgress?.(Math.max(0, Math.min(1, x)));

    const finish = async () => {
      const s = state.current;
      if (s.ready || s.finishing) return;
      s.finishing = true;
      s.duration = video.duration || 0;
      s.maxFrame = Math.max(0, Math.floor(s.duration * MEDIA.fps) - 1);

      // iOS/WebKit won't paint a decoded frame on a <video> that has never
      // been started. A muted play() → pause() in the same tick "primes" the
      // compositor without any visible playback. Nothing autoplays.
      if (isWebKitTouch()) {
        try {
          await video.play();
        } catch {}
        video.pause();
      }

      s.ready = true;
      s.shown = -1;
      s.target = 0;
      pump();
      report(1);
      cb.current.onReady?.(s.duration);
    };

    const onLoaded = () => {
      if (video.readyState >= 2) finish();
    };
    video.addEventListener("loadeddata", onLoaded);
    video.addEventListener("canplay", onLoaded);
    video.addEventListener("seeked", pump);

    (async () => {
      try {
        const res = await fetch(src, { signal: abort.signal });
        if (!res.ok || !res.body) throw new Error("stream unavailable");
        const total = Number(res.headers.get("content-length")) || 0;
        const reader = res.body.getReader();
        const chunks = [];
        let received = 0;
        let fake = 0;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          received += value.length;
          // Unknown length (e.g. compressed dev server): ease towards 95%.
          fake = fake + (0.95 - fake) * 0.04;
          report(total ? (received / total) * 0.96 : fake);
        }
        objectUrl = URL.createObjectURL(new Blob(chunks, { type: "video/mp4" }));
        video.src = objectUrl;
      } catch (err) {
        if (abort.signal.aborted) return;
        // Fallback: let the element stream it. Progress from buffered ranges.
        video.preload = "auto";
        video.src = src;
        fakeTimer = window.setInterval(() => {
          const d = video.duration;
          if (d && video.buffered.length) report((video.buffered.end(video.buffered.length - 1) / d) * 0.96);
        }, 200);
      }
      video.load();
    })();

    return () => {
      abort.abort();
      window.clearInterval(fakeTimer);
      video.removeEventListener("loadeddata", onLoaded);
      video.removeEventListener("canplay", onLoaded);
      video.removeEventListener("seeked", pump);
      video.removeAttribute("src");
      video.load();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      state.current.ready = false;
      state.current.finishing = false;
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className={styles.video}
      muted
      playsInline
      preload="none"
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}

/** 1920 rendition by default; 1280 on data-saver, slow links or low memory. */
function pickSource() {
  if (typeof navigator === "undefined") return MEDIA.hi;
  const c = navigator.connection;
  const slow = c && (c.saveData || /(^|-)2g|3g/.test(c.effectiveType || ""));
  const lowMem = navigator.deviceMemory && navigator.deviceMemory <= 2;
  return slow || lowMem ? MEDIA.lo : MEDIA.hi;
}

function isWebKitTouch() {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  const iOS = /iP(hone|ad|od)/.test(ua) || (ua.includes("Macintosh") && navigator.maxTouchPoints > 1);
  return iOS;
}
