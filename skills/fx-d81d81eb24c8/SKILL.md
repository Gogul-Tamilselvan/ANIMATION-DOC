---
name: fx-d81d81eb24c8
description: "Recreate Responsive sidebar shortcut, trigger and collapse rail from Priya-main using the preserved source implementation. Use when this exact effect is requested."
---

# Responsive sidebar shortcut, trigger and collapse rail

Use the [implementation guide](../../documentation/fx-d81d81eb24c8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Priya-main/components/ui/sidebar.tsx) around lines 65–305; the excerpt alone may depend on its surrounding state.

Trigger: Click / keyboard / responsive state. Target: `[data-sidebar="sidebar"], [data-sidebar="trigger"]`.

- open?: boolean
- onOpenChange?: (open: boolean) => void
- const [openMobile, setOpenMobile] = React.useState(false)
- // We use openProp and setOpenProp for control from outside the component.
- const [_open, _setOpen] = React.useState(defaultOpen)
- const open = openProp ?? _open
- const openState = typeof value === "function" ? value(open) : value
- setOpenProp(openState)
- _setOpen(openState)
- document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
- [setOpenProp, open]
- // Helper to toggle the sidebar.
- const toggleSidebar = React.useCallback(() => {
- return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open)
- // Adds a keyboard shortcut to toggle the sidebar.
- toggleSidebar()
- }, [toggleSidebar])
- const state = open ? "expanded" : "collapsed"
- open,
- openMobile,
- toggleSidebar,
- [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar]
- const { isMobile, state, openMobile, setOpenMobile } = useSidebar()
- <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
- "relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear",
- "fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex",
- const { toggleSidebar } = useSidebar()
- toggleSidebar()
- const { toggleSidebar } = useSidebar()
- aria-label="Toggle Sidebar"
- onClick={toggleSidebar}
- "absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-sidebar-border sm:flex",

Keep the original React / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-d81d81eb24c8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
