# Reusable accordion — synchronized original component

ID: fx-9acc1ee428e9

## Visual preview
[Open the original live scene](/p/velora-code-main/ui-preview.html?component=accordion). Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: [data-slot="accordion"]. Status: original UI composition verified (tested props).

## Description
Radix accordion height opening/closing uses animate-accordion-down/up; trigger chevron rotates180deg with200ms transform and hover underline/focus ring.

Record type: motion / transition. Category: Hover & state / Input & interface states.

## Original source and attribution
[velora-code-main/components/ui/accordion.tsx:1](../source-references/velora-code-main/components/ui/accordion.tsx) (through line 67). Original project metadata and licensing files are retained in source-references/velora-code-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, Tailwind CSS, react, lucide-react, radix-ui

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/velora-code-main/ui-preview.html?component=accordion on the library server. To reuse the exact scene in another site, copy public/projects/velora-code-main, source-references/velora-code-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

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
1. Radix accordion height opening/closing uses animate-accordion-down/up; trigger chevron rotates180deg with200ms transform and hover underline/focus ring.
2. Source utility: transition-all
3. Source utility: hover:underline
4. Source utility: focus-visible:border-ring
5. Source utility: focus-visible:ring-[3px]
6. Source utility: focus-visible:ring-ring/50
7. Source utility: transition-transform
8. Source utility: duration-200
9. Source utility: data-[state=closed]:animate-accordion-up
10. Source utility: data-[state=open]:animate-accordion-down

Source conditions: []
Related files: lib/utils.tsx

## Reusable implementation
[Context player](../animations/hover-state/fx-9acc1ee428e9/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/hover-state/fx-9acc1ee428e9/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import { Accordion as AccordionPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Accordion({
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-b last:border-b-0", className)}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon className="pointer-events-none size-4 shrink-0 translate-y-0.5 text-muted-foreground transition-transform duration-200" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
      {...props}
    >
      <div className={cn("pt-0 pb-4", className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }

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
[Use the reproduction skill](../skills/fx-9acc1ee428e9/SKILL.md).

## Original UI composition

The [source-faithful lab composition](../scripts/ui-lab-previews.mjs) imports the original exports from `velora-code-main/components/ui/accordion.tsx` and supplies neutral children. Copy the original component and local utils, install its declared dependencies and preserve the original globals/Tailwind styles. Exact exports: Accordion, AccordionItem, AccordionTrigger, AccordionContent. Verified configuration: {}. Test evidence is retained in `research/ui-lab-verification.json`. Individual source variants beyond the tested props remain unverified.
