# App · App

ID: fx-837afc0dcf2b

## Visual preview
[Open the original live scene](/p/mamitha-baiju-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
App · App. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[mamitha-baiju-main/src/App.tsx:12](../source-references/mamitha-baiju-main/src/App.tsx) (through line 39). Original project metadata and licensing files are retained in source-references/mamitha-baiju-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
Framer Motion, React

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/mamitha-baiju-main/ on the library server. To reuse the exact scene in another site, copy public/projects/mamitha-baiju-main, source-references/mamitha-baiju-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "framer-motion": "^12.23.12",
  "lucide-react": "^0.469.0",
  "react": "^18.3.1",
  "react-dom": "^18.3.1"
}
```

## Animation breakdown
1. const journey = useTransform(scrollY, (v) => (vh > 0 ? v / vh - INTRO_VH : -INTRO_VH))

Source conditions: []
Related files: ./components/HeroIntroStage, ./components/MomentsSection, ./components/ReelSection, ./components/ScreenSection, ./components/GallerySection, ./components/FinaleSection, ./components/ButterflyStream, ./lib/heroMotion, ./lib/curve

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-837afc0dcf2b/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-837afc0dcf2b/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
export default function App() {
  const { vh } = useViewport()

  /* One value drives the entire page: viewports scrolled, ANCHORED AT THE
   * HERO. The intro sits before it at negative s, so inserting it moved not
   * one downstream mark. Because the journey is a distance rather than a
   * 0→1 fraction, appending a section extends it instead of re-timing
   * everything, and the butterflies never reset at a section boundary. */
  const { scrollY } = useScroll()
  const journey = useTransform(scrollY, (v) => (vh > 0 ? v / vh - INTRO_VH : -INTRO_VH))

  return (
    <PointerParallaxProvider>
      <JourneyProvider progress={journey}>
        <main className="relative w-full">
          <HeroIntroStage />
          <MomentsSection />
          <ReelSection />
          <ScreenSection />
          <GallerySection />
          <FinaleSection />
          <ButterflyStream />
        </main>
      </JourneyProvider>
    </PointerParallaxProvider>
  )
}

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



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-837afc0dcf2b/SKILL.md).
