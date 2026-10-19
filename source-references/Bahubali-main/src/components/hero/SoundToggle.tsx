"use client";

import { forwardRef, useRef, useState } from "react";
import { MEDIA } from "@/lib/hero-config";
import { audioBus } from "@/lib/audio-cues";

/**
 * A whisper-quiet ambience control. Browsers block autoplay-with-sound, so the
 * ambient bed only starts on this deliberate gesture, fading up gently. The
 * four bars animate while playing (equaliser), settle when muted.
 */
const SoundToggle = forwardRef<HTMLDivElement, { className?: string }>(
  function SoundToggle({ className }, ref) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [on, setOn] = useState(false);

    const toggle = async () => {
      if (on) {
        audioBus.disable();
        audioRef.current?.pause();
        setOn(false);
        return;
      }

      // Enable the synthesized cue bus (thunder/impacts) under this gesture.
      audioBus.enable();
      setOn(true);

      // Best-effort ambient bed. The source track is near-silent, so the duel's
      // synthesized cues carry the sound design.
      const audio = audioRef.current;
      if (audio) {
        try {
          audio.volume = 0;
          await audio.play();
          const start = performance.now();
          const fade = (now: number) => {
            const k = Math.min(1, (now - start) / 1400);
            audio.volume = 0.4 * k;
            if (k < 1) requestAnimationFrame(fade);
          };
          requestAnimationFrame(fade);
        } catch {
          /* autoplay policy — the cue bus still works */
        }
      }
    };

    return (
      <div ref={ref} className={`sound-toggle ${className ?? ""}`}>
        <button
          type="button"
          onClick={toggle}
          data-cursor="hover"
          aria-pressed={on}
          aria-label={on ? "Mute ambience" : "Play ambience"}
          className={`sound-toggle__btn ${on ? "is-on" : ""}`}
        >
          <span />
          <span />
          <span />
          <span />
        </button>
        <span className="sound-toggle__label">{on ? "Sound" : "Silence"}</span>
        <audio ref={audioRef} src={MEDIA.ambient} loop preload="auto" />
      </div>
    );
  },
);

export default SoundToggle;
