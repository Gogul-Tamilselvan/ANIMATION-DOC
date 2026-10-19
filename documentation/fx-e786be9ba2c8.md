# Hero Footer · Hero Footer

ID: fx-e786be9ba2c8

## Visual preview
[Open the original live scene](/p/mamitha-baiju-main/). Trigger: Mount, timeline, or component state. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Hero Footer · Hero Footer. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Typography / Text and typography animations.

## Original source and attribution
[mamitha-baiju-main/src/components/HeroFooter.tsx:9](../source-references/mamitha-baiju-main/src/components/HeroFooter.tsx) (through line 38). Original project metadata and licensing files are retained in source-references/mamitha-baiju-main. No new license is granted for source, brands, fonts or media.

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
1. initial={{ opacity: 0 }}
2. animate={{ opacity: 1 }}
3. transition={{ duration: 1.2, delay: 2.4 }}
4. className="label text-[0.58rem] text-[#2b2d31] transition-opacity duration-300 hover:opacity-55 md:text-[0.65rem]"

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/typography/fx-e786be9ba2c8/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/typography/fx-e786be9ba2c8/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
export default function HeroFooter() {
  return (
    <motion.div
      className="absolute inset-x-0 bottom-0 z-40 px-7 pb-6 md:px-14 md:pb-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, delay: 2.4 }}
    >
      <div className="mx-auto flex max-w-[1680px] items-end justify-between gap-6">
        <p className="font-ui text-[0.6rem] leading-[1.6] whitespace-nowrap text-[#6d7078] md:text-[0.7rem]">
          © 2025 Mamitha Baiju.
          <span className="hidden sm:inline"> All Rights Reserved.</span>
        </p>
        <ul className="flex items-center gap-4 md:gap-8">
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                className="label text-[0.58rem] text-[#2b2d31] transition-opacity duration-300 hover:opacity-55 md:text-[0.65rem]"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

```

## Customization
- `duration: 1.2`
- `delay: 2.4 `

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
[Use the reproduction skill](../skills/fx-e786be9ba2c8/SKILL.md).
