---
name: fx-6252b3dadb70
description: "Recreate position: fixed; top: 0; left: 0; bottom: 0; right: 0; padding: 30px 10px; transition: visibility 0.8s ease 0s; visibility: hidden visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# position: fixed; top: 0; left: 0; bottom: 0; right: 0; padding: 30px 10px; transition: visibility 0.8s ease 0s; visibility: hidden visual treatment

Use the [implementation guide](../../documentation/fx-6252b3dadb70.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/popup/popup.scss) around lines 17–32; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `position: fixed;
	top: 0;
	left: 0;
	bottom: 0;
	right: 0;
	padding: 30px 10px;
	transition: visibility 0.8s ease 0s;
	visibility: hidden;
	pointer-events: none;
	&[data-anim-popup-active]`.

- z-index: 150;
visibility: visible;
overflow: auto;
pointer-events: auto;

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-6252b3dadb70/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original popup has an empty content slot and no opener; a meaningful open/close demonstration requires consuming source markup.
