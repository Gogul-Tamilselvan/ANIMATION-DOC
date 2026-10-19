---
name: fx-213591aab79c
description: "Recreate Embla carousel axis and keyboard navigation from Priya-main using the preserved source implementation. Use when this exact effect is requested."
---

# Embla carousel axis and keyboard navigation

Use the [implementation guide](../../documentation/fx-213591aab79c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Priya-main/components/ui/carousel.tsx) around lines 45–238; the excerpt alone may depend on its surrounding state.

Trigger: Click / keyboard / responsive state. Target: `[aria-roledescription="carousel"]`.

- axis: orientation === "horizontal" ? "x" : "y",
- const scrollPrev = React.useCallback(() => {
- api?.scrollPrev()
- const scrollNext = React.useCallback(() => {
- api?.scrollNext()
- scrollPrev()
- scrollNext()
- [scrollPrev, scrollNext]
- scrollPrev,
- scrollNext,
- aria-roledescription="carousel"
- aria-roledescription="slide"
- const { orientation, scrollPrev, canScrollPrev } = useCarousel()
- onClick={scrollPrev}
- const { orientation, scrollNext, canScrollNext } = useCarousel()
- onClick={scrollNext}

Keep the original React / Embla Carousel implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-213591aab79c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
