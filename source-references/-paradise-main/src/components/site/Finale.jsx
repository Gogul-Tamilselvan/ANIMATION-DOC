"use client";

import { useEffect, useRef } from "react";
import { SITE } from "@/content/site";
import { cue } from "@/lib/timeline";
import { createFire } from "@/lib/fire";
import { boltPulse, drawBolt, makeBolt } from "@/lib/bolt";
import styles from "./Finale.module.css";

/**
 * FINALE — the last footage, autoplaying (muted) when you reach it.
 *
 *   ~7s   "Natural Star / NANI" surfaces over the wide shot
 *   ~18s  "in"
 *   ~19s  two thunder strikes — flash, shake
 *   ~19s  the footage sinks into shadow; real fire rises from the bottom
 *         (lib/fire.js), embers fly
 *   ~20s  THE PARADISE burns in, letter by letter, white-hot → settled
 *   ~23s  the credit line; then it holds on the last frame, fire burning.
 *
 * Everything is keyed to video.currentTime (content/site.js → finale), so
 * the graphics stay locked to the footage. Pauses when scrolled away;
 * restarts if you come back after it has finished.
 */
export default function Finale() {
  const { finale, title } = SITE;
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const fireRef = useRef(null);
  const fxRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const fxc = fxRef.current;
    const ctx = fxc.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = matchMedia("(max-width: 767px)").matches;
    const fire = createFire(fireRef.current, { scale: small ? 0.35 : 0.5 });
    const rand = (a, b) => a + Math.random() * (b - a);

    video.src = small ? finale.video.lo : finale.video.hi;

    let W = 0, H = 0, dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      W = fxc.clientWidth;
      H = fxc.clientHeight;
      fxc.width = Math.round(W * dpr);
      fxc.height = Math.round(H * dpr);
      fire?.resize();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(section);

    const S = { visible: false, ended: false, lastT: 0, flash: 0, shake: 0, bolts: [], embers: [], time: 0, last: performance.now(), vars: {} };
    const setVar = (k, v) => {
      const s = v.toFixed(3);
      if (S.vars[k] !== s) {
        S.vars[k] = s;
        section.style.setProperty(k, s);
      }
    };

    // Autoplay while at least half of it is on screen.
    const io = new IntersectionObserver(
      ([e]) => {
        S.visible = e.isIntersecting;
        if (S.visible) {
          if (S.ended) {
            S.ended = false;
            video.currentTime = 0;
          }
          video.play().catch(() => {});
        } else video.pause();
      },
      { threshold: 0.5 }
    );
    io.observe(section);
    const onEnded = () => (S.ended = true);
    video.addEventListener("ended", onEnded);

    const strike = () => {
      const x = W * rand(0.3, 0.7);
      S.bolts.push({ ...makeBolt(x + W * rand(-0.1, 0.1), -10, x, H * rand(0.42, 0.6), rand), age: 0, life: 0.8 });
      S.flash = Math.max(S.flash, 0.38);
      S.shake = 1;
      for (let i = 0; i < (small ? 40 : 90); i++) {
        S.embers.push({ x: x + rand(-40, 40), y: H * rand(0.45, 0.6), vx: rand(-1, 1) * H * 0.5, vy: -rand(0.2, 0.9) * H, life: rand(0.8, 2), age: 0, r: rand(0.8, 2.4) });
      }
    };

    let raf = 0;
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - S.last) / 1000 || 0.016);
      S.last = now;
      if (!S.visible) return;
      S.time += dt;

      const t = S.ended ? video.duration || 99 : video.currentTime;
      // Thunder fires as the footage crosses each strike time.
      for (const at of finale.strikes) if (S.lastT < at && t >= at) strike();
      S.lastT = t;

      const name = cue(t, finale.name.at).v;
      const pre = cue(t, [...finale.pre.at, 999, 1000]).v;
      const fireV = Math.min(1, Math.max(0, (t - finale.fire[0]) / (finale.fire[1] - finale.fire[0])));
      const titleV = Math.min(1, Math.max(0, (t - finale.title[0]) / (finale.title[1] - finale.title[0])));
      const credits = cue(t, [...finale.credits.at, 999, 1000]).v;

      S.flash = Math.max(0, S.flash - dt * 2.4);
      S.shake = Math.max(0, S.shake - dt * 2.4);
      const shk = reduce ? 0 : S.shake * S.shake * (small ? 7 : 12);
      const sx = (Math.random() * 2 - 1) * shk;
      const sy = (Math.random() * 2 - 1) * shk;

      setVar("--name", name);
      setVar("--pre", pre);
      setVar("--fire", fireV);
      setVar("--title", titleV);
      setVar("--credits", credits);
      setVar("--flash", S.flash);
      section.style.setProperty("--sx", `${sx.toFixed(1)}px`);
      section.style.setProperty("--sy", `${sy.toFixed(1)}px`);

      fire?.render({
        time: S.time,
        mouseX: 0.5,
        mouseY: 0.9,
        sides: fireV * 0.55,
        floor: fireV * 0.95,
        wind: Math.sin(S.time * 0.3) * 0.25,
        heat: 0.3 + S.flash,
      });

      // Bolts + embers.
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.translate(sx, sy);
      for (let i = S.bolts.length - 1; i >= 0; i--) {
        const b = S.bolts[i];
        b.age += dt;
        if (b.age >= b.life) S.bolts.splice(i, 1);
        else drawBolt(ctx, b, boltPulse(b.age, b.life), H);
      }
      // A steady rise of embers off the fire once it's lit.
      if (!reduce && fireV > 0.05 && Math.random() < fireV * (small ? 0.5 : 0.9)) {
        S.embers.push({ x: rand(0, W), y: H * 1.02, vx: rand(-0.05, 0.05) * H, vy: -rand(0.12, 0.35) * H, life: rand(1.5, 3.5), age: 0, r: rand(0.6, 1.8) });
      }
      ctx.globalCompositeOperation = "lighter";
      for (let i = S.embers.length - 1; i >= 0; i--) {
        const e = S.embers[i];
        e.age += dt;
        if (e.age >= e.life) {
          S.embers.splice(i, 1);
          continue;
        }
        e.vx *= 1 - dt * 0.8;
        e.vy = e.vy * (1 - dt * 0.4) + H * 0.02 * dt;
        e.x += (e.vx + Math.sin(S.time * 2 + i) * 12) * dt;
        e.y += e.vy * dt;
        const k = 1 - e.age / e.life;
        ctx.fillStyle = `rgba(255,${Math.round(150 + 90 * k)},${Math.round(60 * k)},${k})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r * (0.6 + k), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      video.removeEventListener("ended", onEnded);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [finale]);

  const n = title.word.length;
  return (
    <section ref={sectionRef} id="finale" className={styles.finale} aria-label={`${title.prefix} ${title.word} — finale`}>
      <div className={styles.shake}>
        <video ref={videoRef} className={styles.video} muted playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />
        <div className={styles.dim} aria-hidden="true" />
        <canvas ref={fireRef} className={styles.fireCanvas} aria-hidden="true" />
        <canvas ref={fxRef} className={styles.fx} aria-hidden="true" />
      </div>
      <div className={styles.flash} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />

      {/* The name — surfaces over the wide shot. */}
      <p className={styles.name}>
        <span className={styles.kicker}>{finale.name.kicker}</span>
        <span className={styles.nameWord}>
          {finale.name.word.split("").map((ch, i) => (
            <span key={i} style={{ "--i": i }}>
              {ch}
            </span>
          ))}
        </span>
      </p>

      {/* The title — burns in last. */}
      <div className={styles.titleBlock}>
        <p className={styles.pre}>{finale.pre.word}</p>
        <h2 className={styles.title} aria-label={`${title.prefix} ${title.word}`}>
          <span className={styles.the}>{title.prefix}</span>
          <span className={styles.word} style={{ "--n": n }}>
            {title.word.split("").map((ch, i) => (
              <span key={i} className={styles.letter} style={{ "--i": i }}>
                {ch}
              </span>
            ))}
          </span>
        </h2>
        <p className={styles.credits}>
          {finale.credits.line.map((l, i) => (
            <span key={l}>
              {i > 0 && <i aria-hidden="true" />}
              {l}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
