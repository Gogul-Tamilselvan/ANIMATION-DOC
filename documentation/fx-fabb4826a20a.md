# Reusable item — synchronized original component

ID: fx-fabb4826a20a

## Visual preview
[Open the original live scene](/p/thenga-main/ui-preview.html?component=item). Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: [data-slot="item-group"]. Status: original UI composition verified (tested props).

## Description
Interactive item color transition100ms and focus ring, link hover accent; CVA variants distinguish fill/border presentation.

Record type: motion / transition. Category: Hover & state / Input & interface states.

## Original source and attribution
[thenga-main/components/ui/item.tsx:1](../source-references/thenga-main/components/ui/item.tsx) (through line 194). Original project metadata and licensing files are retained in source-references/thenga-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, Tailwind CSS, react, class-variance-authority, radix-ui

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/thenga-main/ui-preview.html?component=item on the library server. To reuse the exact scene in another site, copy public/projects/thenga-main, source-references/thenga-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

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
1. Interactive item color transition100ms and focus ring, link hover accent; CVA variants distinguish fill/border presentation.
2. Source utility: transition-colors
3. Source utility: duration-100
4. Source utility: focus-visible:border-ring
5. Source utility: focus-visible:ring-[3px]
6. Source utility: focus-visible:ring-ring/50
7. Source utility: [a]:transition-colors
8. Source utility: [a]:hover:bg-accent/50

Source conditions: []
Related files: lib/utils.tsx, components/ui/separator.tsx

## Reusable implementation
[Context player](../animations/hover-state/fx-fabb4826a20a/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/hover-state/fx-fabb4826a20a/implementation.mjs';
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
import { Separator } from "@/components/ui/separator"

function ItemGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="list"
      data-slot="item-group"
      className={cn("group/item-group flex flex-col", className)}
      {...props}
    />
  )
}

function ItemSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={cn("my-0", className)}
      {...props}
    />
  )
}

const itemVariants = cva(
  "group/item flex flex-wrap items-center rounded-md border border-transparent text-sm transition-colors duration-100 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [a]:transition-colors [a]:hover:bg-accent/50",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border-border",
        muted: "bg-muted/50",
      },
      size: {
        default: "gap-4 p-4",
        sm: "gap-2.5 px-4 py-3",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Item({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof itemVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div"
  return (
    <Comp
      data-slot="item"
      data-variant={variant}
      data-size={size}
      className={cn(itemVariants({ variant, size, className }))}
      {...props}
    />
  )
}

const itemMediaVariants = cva(
  "flex shrink-0 items-center justify-center gap-2 group-has-[[data-slot=item-description]]/item:translate-y-0.5 group-has-[[data-slot=item-description]]/item:self-start [&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "size-8 rounded-sm border bg-muted [&_svg:not([class*='size-'])]:size-4",
        image:
          "size-10 overflow-hidden rounded-sm [&_img]:size-full [&_img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function ItemMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof itemMediaVariants>) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn(itemMediaVariants({ variant, className }))}
      {...props}
    />
  )
}

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-content"
      className={cn(
        "flex flex-1 flex-col gap-1 [&+[data-slot=item-content]]:flex-none",
        className
      )}
      {...props}
    />
  )
}

function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-title"
      className={cn(
        "flex w-fit items-center gap-2 text-sm leading-snug font-medium",
        className
      )}
      {...props}
    />
  )
}

function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="item-description"
      className={cn(
        "line-clamp-2 text-sm leading-normal font-normal text-balance text-muted-foreground",
        "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className
      )}
      {...props}
    />
  )
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-actions"
      className={cn("flex items-center gap-2", className)}
      {...props}
    />
  )
}

function ItemHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-header"
      className={cn(
        "flex basis-full items-center justify-between gap-2",
        className
      )}
      {...props}
    />
  )
}

function ItemFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-footer"
      className={cn(
        "flex basis-full items-center justify-between gap-2",
        className
      )}
      {...props}
    />
  )
}

export {
  Item,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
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

Next server behavior uses a browser adapter; next/font classes use fallback fonts. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-fabb4826a20a/SKILL.md).

## Original UI composition

The [source-faithful lab composition](../scripts/ui-lab-previews.mjs) imports the original exports from `thenga-main/components/ui/item.tsx` and supplies neutral children. Copy the original component and local utils, install its declared dependencies and preserve the original globals/Tailwind styles. Exact exports: . Verified configuration: {}. Test evidence is retained in `research/ui-lab-verification.json`. Individual source variants beyond the tested props remain unverified.
