# Editorial hover zoom, gradient and glass caption

ID: fx-cde05cc0ee83

## Visual preview
[Open the original live scene](/p/R-VERIE-A-Waking-Dream-main/). Trigger: Source state, hover/focus, or original component lifecycle. Target: #reverie. Status: context available · effect unverified.

## Description
Artwork scales1→1.06 over1200ms luxury ease. Gradient opacity.7→.9 over500ms, glass caption rises translateY3→0 and opacity0→1 over500ms. Original independent Framer curtain scaleY1→0 at40% visible1.1s remains intact.

Record type: motion / transition. Category: Interface utility motion / Interface utility motion.

## Original source and attribution
[R-VERIE-A-Waking-Dream-main/src/components/sections/Editorial.tsx:1](../source-references/R-VERIE-A-Waking-Dream-main/src/components/sections/Editorial.tsx) (through line 135). Original project metadata and licensing files are retained in source-references/R-VERIE-A-Waking-Dream-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, Tailwind CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/R-VERIE-A-Waking-Dream-main/ on the library server. To reuse the exact scene in another site, copy public/projects/R-VERIE-A-Waking-Dream-main, source-references/R-VERIE-A-Waking-Dream-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "class-variance-authority": "^0.7.0",
  "clsx": "^2.1.1",
  "framer-motion": "^11.3.24",
  "lenis": "^1.1.14",
  "next": "^14.2.35",
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "tailwind-merge": "^2.5.2"
}
```

## Animation breakdown
1. Artwork scales1→1.06 over1200ms luxury ease. Gradient opacity.7→.9 over500ms, glass caption rises translateY3→0 and opacity0→1 over500ms. Original independent Framer curtain scaleY1→0 at40% visible1.1s remains intact.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/interface-utility-motion/fx-cde05cc0ee83/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/interface-utility-motion/fx-cde05cc0ee83/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { assets } from "@/lib/constants";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

type PlateProps = {
  src: string;
  alt: string;
  index: string;
  title: string;
  caption: string;
  aspect: string;
  priority?: boolean;
};

/** A single framed artwork with a curtain reveal + glass hover caption. */
function Plate({
  src,
  alt,
  index,
  title,
  caption,
  aspect,
  priority,
}: PlateProps) {
  return (
    <figure className="group relative">
      <div
        className={cn(
          "relative overflow-hidden rounded-[1.75rem] border border-white/10 shadow-elevated",
          aspect,
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 92vw, 45vw"
          priority={priority}
          className="object-cover transition-transform duration-[1200ms] ease-luxury group-hover:scale-[1.06]"
        />

        {/* Curtain that lifts to unveil the artwork */}
        <motion.div
          initial={{ scaleY: 1 }}
          whileInView={{ scaleY: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.1, ease: ease.expoOut }}
          className="absolute inset-0 origin-top bg-background"
        />

        {/* Legibility gradient + hover caption */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

        <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 p-6 opacity-0 transition-all duration-500 ease-luxury group-hover:translate-y-0 group-hover:opacity-100 sm:p-8">
          <div className="glass inline-flex flex-col rounded-2xl px-5 py-4">
            <span className="text-eyebrow uppercase text-gold-light/90">
              {title}
            </span>
            <span className="mt-1 text-sm text-foreground/75">{caption}</span>
          </div>
        </figcaption>

        {/* Index marker */}
        <span className="absolute left-6 top-6 font-serif text-lg italic text-foreground/70 sm:left-8 sm:top-8">
          {index}
        </span>
      </div>
    </figure>
  );
}

export function Editorial() {
  return (
    <Section id="reverie" spacing="lg" containerSize="wide" grain>
      {/* Intro */}
      <div className="mx-auto mb-16 max-w-3xl text-center sm:mb-24">
        <Reveal preset="fade-up">
          <Eyebrow align="center" className="justify-center">
            Chapter I — The Reaching
          </Eyebrow>
        </Reveal>
        <Reveal preset="fade-up" delay={0.08}>
          <h2 className="mt-6 font-serif text-display-md font-light leading-tight text-balance">
            To touch a dream is to reach
            <br className="hidden sm:block" /> for the{" "}
            <span className="italic text-gradient-gold">light</span> — and feel
            it reach back.
          </h2>
        </Reveal>
        <Reveal preset="fade-up" delay={0.16}>
          <p className="mx-auto mt-7 max-w-xl text-pretty text-base leading-relaxed text-foreground/65 sm:text-lg">
            Two frames from the reverie. One hand, raised to a sky of stardust.
            One meadow, exhaling clouds into an endless blue. Both belong to the
            same waking dream.
          </p>
        </Reveal>
      </div>

      {/* Two artworks, staggered */}
      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
        <Parallax speed={60} className="md:mt-8">
          <Plate
            src={assets.imageHand}
            alt="A hand covered in glittering stardust reaches toward a deep blue sky above a field of wildflowers"
            index="01"
            title="The Reaching"
            caption="Hands full of starlight."
            aspect="aspect-[4/5]"
            priority
          />
        </Parallax>

        <Parallax speed={-40} className="md:mt-24 lg:mt-40">
          <Plate
            src={assets.imageMeadow}
            alt="A green hilltop meadow scattered with daisies beneath a bright blue sky and soft clouds"
            index="02"
            title="The Meadow"
            caption="Where the sky comes to rest."
            aspect="aspect-[4/5]"
          />
        </Parallax>
      </div>
    </Section>
  );
}

```

## Customization
- `duration: 1.1`
- `ease: ease.expoOut `
- `delay={0.08`
- `delay={0.16`
- `speed={60`
- `speed={-40`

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
[Use the reproduction skill](../skills/fx-cde05cc0ee83/SKILL.md).
