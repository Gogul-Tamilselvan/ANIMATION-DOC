# Hero handoff typography and foliage entrance

ID: fx-ed2cfc788ef8

## Visual preview
[Open the original live scene](/p/thenga-main/). Trigger: Load / scroll / pointer / click. Target: .header-actions. Status: computed state change observed.

## Description
Header and eyebrow enter.9s; masked lines1.15s/.12 stagger; support copy1s/.1 stagger; SVG fronds rotate/scale1.7s.

Record type: motion / transition. Category: Typography / Text and typography.

## Original source and attribution
[thenga-main/app/intro.tsx:139](../source-references/thenga-main/app/intro.tsx) (through line 173). Original project metadata and licensing files are retained in source-references/thenga-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, GSAP, ScrollTrigger

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/thenga-main/ on the library server. To reuse the exact scene in another site, copy public/projects/thenga-main, source-references/thenga-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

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
  "three": "^0.186.1",
  "vaul": "^1.1.2",
  "zod": "^3.25.76"
}
```

## Animation breakdown
1. Header and eyebrow enter.9s; masked lines1.15s/.12 stagger; support copy1s/.1 stagger; SVG fronds rotate/scale1.7s.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/typography/fx-ed2cfc788ef8/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/typography/fx-ed2cfc788ef8/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
    .from('.header-actions', { y: -26, opacity: 0, duration: .9, ease: 'power3.out', clearProps: 'transform,opacity' }, ENTER)
    .from('.hero-title .eyebrow', { y: 14, opacity: 0, duration: .9, ease: 'power3.out', clearProps: 'transform,opacity' }, ENTER)
    .from('.hero-title .line > span', { yPercent: 110, duration: 1.15, stagger: .12, clearProps: 'transform' }, ENTER + .08)
    .from('.hero-benefits, .hero-description, .hero-bottom', { y: 28, opacity: 0, duration: 1, stagger: .1, ease: 'power3.out', clearProps: 'transform,opacity' }, ENTER + .3)
    .from('.chapter-nav, .floating-cta', { opacity: 0, duration: .8, ease: 'power2.out', clearProps: 'opacity' }, ENTER + .5)
    .from('.hero-frond svg', { opacity: 0, scale: .6, rotation: '-=35', duration: 1.7, stagger: .15, ease: 'power3.out' }, ENTER - .3)
    .to(introState, { bloom: 1, duration: 1.9, ease: 'power2.out' }, MOVE + FLIGHT - .45)
    .call(handoff, undefined, MOVE + FLIGHT);
  };

  const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
  Promise.race([Promise.all([document.fonts.ready, coconut.decode().catch(() => {}), prepare?.().catch(() => {})]), wait(2600)])
   .then(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))))
   .then(() => { if (!cancelled) ctx = gsap.context(build); });
  return () => {
   cancelled = true; release(); ctx?.revert(); tl = undefined;
   html.classList.remove('intro-running'); introState.bloom = 1; el.style.display = '';
  };
 }, [onDone, prepare]);

 return <div className="intro" ref={root} aria-hidden="true">
  <div className="intro-panel">
   <div className="intro-crown">{crown.map((f, i) => <Frond key={i} className="intro-frond" variant={f.variant} tone={f.tone} style={{ '--l': f.length } as React.CSSProperties} />)}</div>
   <span className="intro-wait" />
   <p className="intro-ml" lang="ml">തേങ്ങ</p>
   <p className="intro-tag">{'A TASTE OF KERALA'.split('').map((c, i) => <span key={i}>{c === ' ' ? ' ' : c}</span>)}</p>
   <i className="intro-line" />
   <span className="intro-shadow" />
   <span className="intro-ripple" />
   {splash.map((_, i) => <span key={i} className="intro-drop" />)}
  </div>
  <div className="intro-mark"><span className="intro-word">{'THENGA'.split('').map((c, i) => <span className="ic" key={i}><span>{c}</span></span>)}</span><span className="intro-slot" /></div>
  <img className="intro-coconut" src="/assets/coconut.png" alt="" draggable={false} />
 </div>;
}
```

## Customization
- `duration: .9`
- `ease: 'power3.out'`
- `duration: .9`
- `ease: 'power3.out'`
- `duration: 1.15`
- `stagger: .12`
- `duration: 1`
- `stagger: .1`
- `ease: 'power3.out'`
- `duration: .8`
- `ease: 'power2.out'`
- `duration: 1.7`
- `stagger: .15`
- `ease: 'power3.out' `
- `duration: 1.9`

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
[Use the reproduction skill](../skills/fx-ed2cfc788ef8/SKILL.md).
