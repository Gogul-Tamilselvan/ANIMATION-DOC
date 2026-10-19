# Staggered scent card scroll ascent

ID: fx-001aa5ff33de

## Visual preview
[Open the original live scene](/p/velora-main/). Trigger: Scroll / pointer. Target: .scent-card. Status: computed state change observed.

## Description
Each scent card fromTo uses per-card scroll-trigger and scrub.8 to settle editorial card layout.

Record type: motion / transition. Category: Layouts & cards / Cards and grids.

## Original source and attribution
[velora-main/app/page.tsx:305](../source-references/velora-main/app/page.tsx) (through line 365). Original project metadata and licensing files are retained in source-references/velora-main. No new license is granted for source, brands, fonts or media.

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
1. Each scent card fromTo uses per-card scroll-trigger and scrub.8 to settle editorial card layout.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/layouts-cards/fx-001aa5ff33de/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/layouts-cards/fx-001aa5ff33de/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
      gsap.utils.toArray<HTMLElement>(".scent-card").forEach((card, i) =>
        gsap.fromTo(
          card,
          { y: [150, 260, 170, 240][i] },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".scent-grid",
              start: "top 95%",
              end: "center 48%",
              scrub: 0.8,
            },
          },
        ),
      );
      gsap.utils.toArray<HTMLElement>(".reveal-line").forEach((el) =>
        gsap.from(el, {
          yPercent: 110,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
        }),
      );
      gsap.matchMedia().add("(min-width: 800px)", () => {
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
      gsap.fromTo(
        ".world-image img",
        { yPercent: -10, scale: 1.15 },
        {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: ".world",
```

## Customization
- `ease: "none"`
- `scrub: 0.8`
- `duration: 1.2`
- `ease: "power3.out"`
- `scrub: 1`
- `duration: 2.2`
- `ease: "none" `
- `duration: 2.2`
- `ease: "none" `
- `duration: 2.2`
- `ease: "none" `
- `ease: "none"`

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
[Use the reproduction skill](../skills/fx-001aa5ff33de/SKILL.md).
