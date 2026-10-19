# Elastic pointer-hover product drift

ID: fx-d3dec97189ec

## Visual preview
[Open the original live scene](/p/velora-main/). Trigger: Scroll / pointer. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Product hover moves element in response to local pointer and resets with1.6s interpolation.

Record type: motion / transition. Category: Pointer & physics / Cursor and pointer.

## Original source and attribution
[velora-main/app/page.tsx:674](../source-references/velora-main/app/page.tsx) (through line 734). Original project metadata and licensing files are retained in source-references/velora-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, GSAP, ScrollTrigger, Lenis

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/velora-main/ on the library server. To reuse the exact scene in another site, copy public/projects/velora-main, source-references/velora-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "@base-ui/react": "^1.7.0",
  "@hookform/resolvers": "^5.7.1",
  "@shadcn/react": "^0.3.0",
  "class-variance-authority": "0.7.1",
  "clsx": "2.1.1",
  "cmdk": "^1.1.1",
  "date-fns": "^4.4.0",
  "drizzle-orm": "0.45.2",
  "embla-carousel-react": "^8.6.0",
  "gsap": "^3.15.0",
  "input-otp": "^1.4.2",
  "lenis": "^1.3.26",
  "lucide-react": "^1.31.0",
  "next": "16.3.4",
  "next-themes": "^0.4.6",
  "radix-ui": "^1.6.7",
  "react": "19.2.6",
  "react-day-picker": "^10.0.1",
  "react-dom": "19.2.6",
  "react-hook-form": "^7.85.0",
  "react-resizable-panels": "^4.12.2",
  "recharts": "^3.8.0",
  "sonner": "^2.0.8",
  "tailwind-merge": "3.6.0",
  "vaul": "^1.1.2",
  "zod": "^3.25.76"
}
```

## Animation breakdown
1. Product hover moves element in response to local pointer and resets with1.6s interpolation.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/pointer-physics/fx-d3dec97189ec/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-d3dec97189ec/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
                  duration: 1.6,
                });
              }
            }}
            onPointerLeave={(e) =>
              gsap.to(e.currentTarget, { x: 0, y: 0, duration: 1.6 })
            }
          >
            <img
              className="hero-photo"
              src={assets.hero}
              alt="VELORA Éclat, surrounded by peach and jasmine in the golden light of a Mediterranean sunset"
              fetchPriority="high"
              width="1672"
              height="941"
            />
          </div>
          <div className="hero-shade" />
          <div className="hero-copy">
            <h1 id="hero-title">
              <span>{t.heroOne}</span>
              <strong>{t.heroTwo}</strong>
            </h1>
            <p>{t.heroCopy}</p>
            <a
              className="pill light"
              href="#collection"
              onClick={(e) => {
                e.preventDefault();
                go("#collection");
              }}
            >
              {t.explore}
              <span className="pill-dot">
                <Plus size={20} />
              </span>
            </a>
          </div>
          <div className="hero-caption">
            <span>ÉCLAT</span>
            <span>{t.eau} · 100 ml</span>
          </div>
          <span className="hero-wordmark" aria-hidden="true">
            velora
          </span>
          <button className="scroll-cue" onClick={() => go("#notes")}>
            <span>{t.scroll}</span>
            <MoveDown size={15} />
          </button>
        </section>
        <section id="notes" className="notes-section">
          <div className="story-intro">
            <div className="section-index">
              <span className="tiny-flower">✳</span>
              <span className="eyebrow">01 / {t.label}</span>
            </div>
            <div className="intro-copy">
              <span className="eyebrow">VELORA PARIS</span>
              <h2 className="statement">
                {t.statement.split(" ").map((word, i) => (
                  <span className="statement-word" key={i}>
```

## Customization
- `duration: 1.6`
- `duration: 1.6 `

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.

Next server behavior uses a browser adapter; next/font classes use fallback fonts. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-d3dec97189ec/SKILL.md).
