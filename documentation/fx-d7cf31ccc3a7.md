# Pinned perfume bottle ritual

ID: fx-d7cf31ccc3a7

## Visual preview
[Open the original live scene](/p/velora-code-main/). Trigger: Scroll / pointer. Target: .signature. Status: target animation API observed.

## Description
Desktop min800px pin choreographs bottle y-25 rotate5 scale1.06 with background xPercent8 and copy y-35 over2.2 normalized timeline.

Record type: motion / transition. Category: Scroll & storytelling / Interactive storytelling.

## Original source and attribution
[velora-code-main/app/page.tsx:489](../source-references/velora-code-main/app/page.tsx) (through line 549). Original project metadata and licensing files are retained in source-references/velora-code-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, GSAP, ScrollTrigger, Lenis

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/velora-code-main/ on the library server. To reuse the exact scene in another site, copy public/projects/velora-code-main, source-references/velora-code-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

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
1. Desktop min800px pin choreographs bottle y-25 rotate5 scale1.06 with background xPercent8 and copy y-35 over2.2 normalized timeline.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-d7cf31ccc3a7/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-d7cf31ccc3a7/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".signature",
            start: "top top",
            end: "+=1100",
            pin: ".signature-stage",
            scrub: 1,
          },
        });
        tl.fromTo(
          ".signature-bottle",
          { y: 55, rotation: -8, scale: 0.84 },
          { y: -25, rotation: 5, scale: 1.06, duration: 2.2, ease: "none" },
          0,
        )
          .fromTo(
            ".signature-ghost",
            { xPercent: -7 },
            { xPercent: 8, duration: 2.2, ease: "none" },
            0,
          )
          .fromTo(
            ".signature-info",
            { y: 80 },
            { y: -35, duration: 2.2, ease: "none" },
            0,
          );
      });
      gsap.matchMedia().add("(min-width: 800px)", () => {
        const track = document.querySelector<HTMLElement>(".moments-track");
        if (!track) return;
        const distance = () => track.scrollWidth - window.innerWidth;
        const slide = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ".moments",
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) =>
              gsap.set(".moments-progress span", { scaleX: self.progress }),
          },
        });
        gsap.utils.toArray<HTMLElement>(".moment img").forEach((image) =>
          gsap.fromTo(
            image,
            { xPercent: -12 },
            {
              xPercent: 12,
              ease: "none",
              scrollTrigger: {
                trigger: image.parentElement,
                containerAnimation: slide,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
```

## Customization
- `scrub: 1`
- `duration: 2.2`
- `ease: "none" `
- `duration: 2.2`
- `ease: "none" `
- `duration: 2.2`
- `ease: "none" `
- `ease: "none"`
- `scrub: 1`
- `ease: "none"`
- `scrub: true`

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
[Use the reproduction skill](../skills/fx-d7cf31ccc3a7/SKILL.md).
