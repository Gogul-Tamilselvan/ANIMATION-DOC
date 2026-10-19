# Projects Section · Project Card

ID: fx-dbc40dcb71e7

## Visual preview
[Open the original live scene](/p/Portfolio2-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Projects Section · Project Card. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[Portfolio2-main/src/sections/ProjectsSection.tsx:53](../source-references/Portfolio2-main/src/sections/ProjectsSection.tsx) (through line 157). Original project metadata and licensing files are retained in source-references/Portfolio2-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
Framer Motion, React

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Portfolio2-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Portfolio2-main, source-references/Portfolio2-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "framer-motion": "^12.38.0",
  "lucide-react": "^0.344.0",
  "react": "^18.3.1",
  "react-dom": "^18.3.1"
}
```

## Animation breakdown
1. const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
2. transformOrigin: 'top center',
3. style={{ color: '#D7E2EA', opacity: 0.6 }}
4. opacity: 0.6,
5. style={{ color: '#D7E2EA', opacity: 0.4 }}

Source conditions: []
Related files: ../components/FadeIn, ../components/ProjectButton

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-dbc40dcb71e7/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-dbc40dcb71e7/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
function ProjectCard({
  project,
  index,
  total,
  progress,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  return (
    // The sticky element itself is the h-[85vh] flow block, a direct child of the
    // cards container — so each card pins at top-24/32 until the container ends,
    // letting later cards stack over it.
    <div className="sticky top-24 md:top-32 h-[85vh]">
      <motion.div
          className="relative rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] p-4 sm:p-6 md:p-8"
          style={{
            scale,
            top: `${index * 28}px`,
            transformOrigin: 'top center',
            backgroundColor: '#0C0C0C',
          }}
        >
          {/* Top row */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-8 px-2 sm:px-4 pb-5 sm:pb-6 md:pb-8">
            <div className="flex items-start gap-4 sm:gap-6 md:gap-10">
              <span
                className="hero-heading font-black leading-none flex-shrink-0"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {project.number}
              </span>
              <div className="pt-1 sm:pt-2 md:pt-3 flex flex-col gap-1.5 sm:gap-2">
                <p
                  className="uppercase tracking-widest text-[0.65rem] sm:text-xs"
                  style={{ color: '#D7E2EA', opacity: 0.6 }}
                >
                  {project.category}
                </p>
                <h3
                  className="font-medium uppercase"
                  style={{ color: '#D7E2EA', fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {project.name}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-xl"
                  style={{
                    color: '#D7E2EA',
                    opacity: 0.6,
                    fontSize: 'clamp(0.8rem, 1.3vw, 1.05rem)',
                  }}
                >
                  {project.description}
                </p>
                <p
                  className="uppercase tracking-widest text-[0.6rem] sm:text-[0.7rem]"
                  style={{ color: '#D7E2EA', opacity: 0.4 }}
                >
                  {project.tags}
                </p>
              </div>
            </div>
            <div className="flex-shrink-0 px-1 pb-1">
              <ProjectButton href={project.href} />
            </div>
          </div>

          {/* Image grid */}
          <div className="flex gap-3 sm:gap-4">
            <div className="w-[40%] flex flex-col gap-3 sm:gap-4">
              <img
                src={project.col1Images[0]}
                alt={`${project.name} visual 1`}
                loading="lazy"
                className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
                style={{ height: 'clamp(130px, 16vw, 230px)' }}
              />
              <img
                src={project.col1Images[1]}
                alt={`${project.name} visual 2`}
                loading="lazy"
                className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
                style={{ height: 'clamp(160px, 22vw, 340px)' }}
              />
            </div>
            <div className="w-[60%]">
              <img
                src={project.col2Image}
                alt={`${project.name} visual 3`}
                loading="lazy"
                className="w-full h-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
              />
            </div>
          </div>
      </motion.div>
    </div>
  );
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
[Use the reproduction skill](../skills/fx-dbc40dcb71e7/SKILL.md).
