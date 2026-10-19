# Reusable button — synchronized original component

ID: fx-a47246d8bccd

## Visual preview
[Open the original live scene](/p/Priya-main/ui-preview.html?component=button). Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: [data-slot="button"]. Status: original UI composition verified (tested props).

## Description
CVA button variants transition hover background/ink and focus/invalid rings; disabled opacity and pointer blocking accompany state.

Record type: motion / transition. Category: Hover & state / Input & interface states.

## Original source and attribution
[Priya-main/components/ui/button.tsx:1](../source-references/Priya-main/components/ui/button.tsx) (through line 65). Original project metadata and licensing files are retained in source-references/Priya-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, Tailwind CSS, react, class-variance-authority, radix-ui

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Priya-main/ui-preview.html?component=button on the library server. To reuse the exact scene in another site, copy public/projects/Priya-main, source-references/Priya-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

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
  "vaul": "^1.1.2",
  "zod": "^3.25.76"
}
```

## Animation breakdown
1. CVA button variants transition hover background/ink and focus/invalid rings; disabled opacity and pointer blocking accompany state.
2. Source utility: transition-all
3. Source utility: focus-visible:border-ring
4. Source utility: focus-visible:ring-[3px]
5. Source utility: focus-visible:ring-ring/50
6. Source utility: hover:bg-primary/90
7. Source utility: hover:bg-destructive/90
8. Source utility: focus-visible:ring-destructive/20
9. Source utility: dark:focus-visible:ring-destructive/40
10. Source utility: hover:bg-accent
11. Source utility: hover:text-accent-foreground
12. Source utility: dark:hover:bg-input/50
13. Source utility: hover:bg-secondary/80
14. Source utility: dark:hover:bg-accent/50
15. Source utility: hover:underline

Source conditions: []
Related files: lib/utils.tsx

## Reusable implementation
[Context player](../animations/hover-state/fx-a47246d8bccd/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/hover-state/fx-a47246d8bccd/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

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

Next server behavior uses a browser adapter; next/font classes use fallback fonts. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-a47246d8bccd/SKILL.md).

## Original UI composition

The [source-faithful lab composition](../scripts/ui-lab-previews.mjs) imports the original exports from `Priya-main/components/ui/button.tsx` and supplies neutral children. Copy the original component and local utils, install its declared dependencies and preserve the original globals/Tailwind styles. Exact exports: Button. Verified configuration: {"variant":{"values":["default","destructive","outline","secondary","ghost","link"]},"size":{"values":["default","xs","sm","lg","icon","icon-xs","icon-sm","icon-lg"]}}. Test evidence is retained in `research/ui-lab-verification.json`. Individual source variants beyond the tested props remain unverified.
