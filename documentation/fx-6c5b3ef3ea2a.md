# Frame-rate independent video scrub inertia

ID: fx-6c5b3ef3ea2a

## Visual preview
[Open the original live scene](/p/HABU--main/). Trigger: Scroll target / animation ticker. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
A ticker interpolates the video playhead toward scroll progress. An idle dead zone suppresses sub-frame seeks; all-intra video eliminates inter-frame decoding chains.

Record type: motion or transition. Category: Images & media / Image and video effects.

## Original source and attribution
[HABU--main/components/sections/film/film-section.tsx:181](../source-references/HABU--main/components/sections/film/film-section.tsx) (through line 212). Original project metadata and licensing files are retained in source-references/HABU--main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, ScrollTrigger, HTML video

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/HABU--main/ on the library server. To reuse the exact scene in another site, copy public/projects/HABU--main, source-references/HABU--main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "@base-ui/react": "^1.6.0",
  "@gsap/react": "^2.1.2",
  "class-variance-authority": "^0.7.1",
  "clsx": "^2.1.1",
  "framer-motion": "^12.42.2",
  "gsap": "^3.15.0",
  "lenis": "^1.3.25",
  "lucide-react": "^1.24.0",
  "next": "15.5.20",
  "react": "19.1.0",
  "react-dom": "19.1.0",
  "shadcn": "^4.13.0",
  "tailwind-merge": "^3.6.0",
  "tw-animate-css": "^1.4.0"
}
```

## Animation breakdown
1. // The playhead. Scroll sets the target; every rAF tick eases the
2. // video's currentTime toward it. The clip is all-intra (every frame a
3. // stall — which is what lets this feel like scrubbing a movie rather
4. if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
5. const target = progressTarget.current * Math.max(video.duration - epsilon, 0);
6. scrubTrigger.kill();

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/images-media/fx-6c5b3ef3ea2a/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/images-media/fx-6c5b3ef3ea2a/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
        // The playhead. Scroll sets the target; every rAF tick eases the
        // video's currentTime toward it. The clip is all-intra (every frame a
        // keyframe) so each seek resolves in one frame — no decode chain, no
        // stall — which is what lets this feel like scrubbing a movie rather
        // than a stuttering <video>. Smoothing is frame-rate independent so
        // 60Hz and 120Hz displays share the same water-like inertia.
        const SMOOTH = 0.2; // approach per 60fps frame
        const applyTime = (_time: number, deltaMs: number) => {
          const video = videoRef.current;
          if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
          if (video.readyState < 2) return; // HAVE_CURRENT_DATA — avoid seeking dry
          const epsilon = 1 / 48; // stay just off the final frame (can render blank)
          const target = progressTarget.current * Math.max(video.duration - epsilon, 0);
          const step = Math.min(deltaMs || 16.67, 50) / 16.67;
          const factor = 1 - Math.pow(1 - SMOOTH, step);
          const next = video.currentTime + (target - video.currentTime) * factor;
          // Dead zone under ~a third of a frame — kills idle micro-seeks that
          // would otherwise keep the decoder busy at rest.
          if (Math.abs(next - video.currentTime) < 0.008) return;
          video.currentTime = next;
        };
        gsap.ticker.add(applyTime);

        return () => {
          gsap.ticker.remove(applyTime);
          scrubTrigger.kill();
        };
      });
    },
    { scope: wrapperRef },
  );

```

## Customization
Follow the concrete values in the source excerpt. Do not invent a universal duration or easing for this effect.

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.

Next server behavior uses a browser adapter; Declared next/font/google families, weights, styles and CSS variables are restored from local licensed Fontsource files. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-6c5b3ef3ea2a/SKILL.md).
