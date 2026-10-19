# Header · Header

ID: fx-23edddfe6b3d

## Visual preview
[Open the original live scene](/p/mamitha-baiju-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Header · Header. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[mamitha-baiju-main/src/components/Header.tsx:9](../source-references/mamitha-baiju-main/src/components/Header.tsx) (through line 160). Original project metadata and licensing files are retained in source-references/mamitha-baiju-main. No new license is granted for source, brands, fonts or media.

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
1. const introGate = useTransform(journey, (s) => ramp(-0.28, -0.04, s))
2. const gateEvents = useTransform(introGate, (o) => (o < 0.05 ? 'none' : 'auto'))
3. style={{ opacity: introGate, pointerEvents: gateEvents }}
4. className="label relative py-1 text-[0.7rem] text-[#2b2d31] transition-opacity duration-300 hover:opacity-55"
5. transition={{ type: 'spring', stiffness: 380, damping: 32 }}
6. className="label group hidden items-center gap-2 rounded-full bg-[#2b2d31] px-6 py-3 text-[0.66rem] text-white transition-colors duration-500 hover:bg-[#43464d] sm:inline-flex"
7. className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
8. strokeWidth={1.8}
9. <Menu className="h-4 w-4" strokeWidth={1.6} />
10. initial={{ opacity: 0 }}
11. animate={{ opacity: 1 }}
12. exit={{ opacity: 0 }}
13. transition={{ duration: 0.35, ease: [0.16, 0.7, 0.22, 1] }}
14. <X className="h-4 w-4" strokeWidth={1.6} />
15. initial={{ opacity: 0, y: 18 }}
16. animate={{ opacity: 1, y: 0 }}
17. transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: [0.16, 0.7, 0.22, 1] }}
18. initial={{ opacity: 0 }}
19. animate={{ opacity: 1 }}
20. transition={{ delay: 0.42, duration: 0.5 }}
21. <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />

Source conditions: []
Related files: ../lib/curve, ../lib/heroMotion

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-23edddfe6b3d/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-23edddfe6b3d/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
export default function Header() {
  const [active, setActive] = useState('Home')
  const [open, setOpen] = useState(false)
  const journey = useJourney()

  /* The header sits above the intro veil, so it hides itself until the hero
     has come forward — the opening screen belongs to the butterflies alone. */
  const introGate = useTransform(journey, (s) => ramp(-0.28, -0.04, s))
  const gateEvents = useTransform(introGate, (o) => (o < 0.05 ? 'none' : 'auto'))

  /* The overlay owns the screen while open — keep the page from scrolling
     underneath it. */
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <motion.header
      className="absolute inset-x-0 top-0 z-50"
      style={{ opacity: introGate, pointerEvents: gateEvents }}
    >
      <div className="mx-auto flex max-w-[1680px] items-center justify-between gap-6 px-7 pt-7 pb-6 md:px-14 md:pt-9 md:pb-8">
        {/* wordmark */}
        <a href="#" className="font-editorial leading-[0.98] text-[#2b2d31] select-none">
          <span className="block text-[1.05rem] tracking-[0.2em] md:text-[1.2rem]">MAMITHA</span>
          <span className="block pl-[0.9em] text-[1.05rem] tracking-[0.2em] md:text-[1.2rem]">
            BAIJU
          </span>
        </a>

        {/* desktop nav */}
        <nav className="hidden items-center gap-7 min-[1000px]:flex xl:gap-11">
          {NAV.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setActive(item)}
              className="label relative py-1 text-[0.7rem] text-[#2b2d31] transition-opacity duration-300 hover:opacity-55"
            >
              {item}
              {active === item && (
                <motion.span
                  layoutId="nav-dot"
                  className="absolute -bottom-1.5 left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-[#2b2d31]"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#"
            className="label group hidden items-center gap-2 rounded-full bg-[#2b2d31] px-6 py-3 text-[0.66rem] text-white transition-colors duration-500 hover:bg-[#43464d] sm:inline-flex"
          >
            Follow
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.8}
            />
          </a>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(43,45,49,0.14)] bg-white/60 text-[#2b2d31] backdrop-blur-sm min-[1000px]:hidden"
          >
            <Menu className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      <div className="mx-auto h-px max-w-[1680px] bg-[rgba(43,45,49,0.09)] md:mx-14 md:max-w-none" />

      {/* ---------------------------------------------- mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            className="fixed inset-0 z-[80] flex flex-col bg-[#f7f7f5] min-[1000px]:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 0.7, 0.22, 1] }}
          >
            <div className="flex items-center justify-between px-7 pt-7 pb-6">
              <span className="font-editorial leading-[0.98] text-[#2b2d31]">
                <span className="block text-[1.05rem] tracking-[0.2em]">MAMITHA</span>
                <span className="block pl-[0.9em] text-[1.05rem] tracking-[0.2em]">BAIJU</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(43,45,49,0.14)] text-[#2b2d31]"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-1 px-8">
              {NAV.map((item, i) => (
                <motion.button
                  key={item}
                  type="button"
                  onClick={() => {
                    setActive(item)
                    setOpen(false)
                  }}
                  className="font-editorial flex items-baseline gap-4 py-2.5 text-left text-[2.2rem] leading-none text-[#2b2d31]"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: [0.16, 0.7, 0.22, 1] }}
                >
                  <span className="label w-7 text-[0.6rem] text-[#a5a8ae]">
                    0{i + 1}
                  </span>
                  {item}
                  {active === item && (
                    <span className="ml-1 h-[5px] w-[5px] rounded-full bg-[#2b2d31]" />
                  )}
                </motion.button>
              ))}
            </nav>

            <motion.div
              className="flex items-center justify-between px-8 pb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.42, duration: 0.5 }}
            >
              <span className="label text-[0.6rem] text-[#8b8e96]">Actor / Performer / Artist</span>
              <a
                href="#"
                className="label inline-flex items-center gap-2 rounded-full bg-[#2b2d31] px-6 py-3 text-[0.66rem] text-white"
              >
                Follow
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

```

## Customization
- `stiffness: 380`
- `damping: 32 `
- `duration: 0.35`
- `ease: [0.16`
- `delay: 0.08 + i * 0.05`
- `duration: 0.5`
- `ease: [0.16`
- `delay: 0.42`
- `duration: 0.5 `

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
[Use the reproduction skill](../skills/fx-23edddfe6b3d/SKILL.md).
