# booking — original sequence

ID: fx-cb91c2f0f6aa

## Visual preview
[Open the original live scene](/p/gireesh-main/). Trigger: Component mount or source timeline clock. Target: [data-close-dialog], [data-book-call]. Status: target found · motion unverified.

## Description
Original authored booking motion and interactions. Inspect the attached complete source, local imports and styles together.

Record type: visual behavior. Category: Visual treatments / Visual techniques.

## Original source and attribution
[gireesh-main/booking.js:1](../source-references/gireesh-main/booking.js) (through line 133). Original project metadata and licensing files are retained in source-references/gireesh-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/gireesh-main/ on the library server. To reuse the exact scene in another site, copy public/projects/gireesh-main, source-references/gireesh-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Original authored booking motion and interactions. Inspect the attached complete source, local imports and styles together.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-cb91c2f0f6aa/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-cb91c2f0f6aa/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
(() => {
  'use strict';
  const dialog = document.getElementById('call-dialog');
  const form = document.getElementById('call-form');
  const success = document.getElementById('call-success');
  const formError = document.getElementById('form-error');
  const submit = document.getElementById('send-enquiry');
  const title = document.getElementById('call-title');
  const description = document.getElementById('call-description');
  let opener;
  let submitting = false;
  let submitted = false;
  let requestId;
  let previousPayload;
  let pageScroll = 0;

  const fields = ['name', 'email', 'phone', 'message'];
  function setErrors(errors) {
    fields.forEach((name) => {
      const field = form.elements.namedItem(name);
      const error = document.getElementById(name + '-error');
      error.textContent = errors[name] || '';
      error.hidden = !errors[name];
      if (errors[name]) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
    });
  }
  function openForm(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return;
    event.preventDefault();
    opener = event.currentTarget;
    if (submitted) {
      submitted = false;
      success.hidden = true;
      form.hidden = false;
      title.hidden = false;
      description.hidden = false;
      setErrors({});
    }
    if (dialog.open) return;
    pageScroll = window.scrollY;
    document.body.style.setProperty('--dialog-scroll', '-' + pageScroll + 'px');
    document.body.classList.add('dialog-open');
    dialog.showModal();
    dialog.scrollTop = 0;
    // Keep the mobile keyboard closed until the visitor chooses a field.
    dialog.querySelector('[data-close-dialog]').focus({ preventScroll: true });
  }
  document.querySelectorAll('[data-book-call]').forEach((button) => button.addEventListener('click', openForm));
  dialog.querySelectorAll('[data-close-dialog]').forEach((button) => button.addEventListener('click', () => dialog.close()));
  let backdropDown = false;
  dialog.addEventListener('pointerdown', (event) => { backdropDown = event.target === dialog; });
  dialog.addEventListener('click', (event) => {
    if (backdropDown && event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    }
    backdropDown = false;
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    document.body.style.removeProperty('--dialog-scroll');
    window.scrollTo({ top: pageScroll, behavior: 'instant' });
    opener?.focus({ preventScroll: true });
  });
  form.addEventListener('input', (event) => {
    const name = event.target.name;
    if (!fields.includes(name)) return;
    event.target.removeAttribute('aria-invalid');
    document.getElementById(name + '-error').hidden = true;
  });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitting) return;
    formError.hidden = true;
    const input = Object.fromEntries(new FormData(form));
    const { data, errors, valid } = window.EnquiryValidation.validate(input);
    setErrors(errors);
    if (!valid) {
      form.elements.namedItem(Object.keys(errors)[0]).focus();
      return;
    }
    const fingerprint = JSON.stringify(data);
    if (fingerprint !== previousPayload) {
      requestId = crypto.randomUUID();
      previousPayload = fingerprint;
    }
    submitting = true;
    submit.disabled = true;
    submit.querySelector('span').textContent = 'Sending…';
    form.setAttribute('aria-busy', 'true');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch('/api/book-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ ...data, website: input.website, requestId }),
        signal: controller.signal,
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) {
        if (result.errors) setErrors(result.errors);
        throw new Error(result.message || 'Your enquiry could not be sent. Please try again or email me directly.');
      }
      submitted = true;
      form.reset();
      previousPayload = undefined;
      requestId = undefined;
      form.hidden = true;
      title.hidden = true;
      description.hidden = true;
      success.hidden = false;
      if (dialog.open) success.focus();
    } catch (error) {
      formError.textContent = error.name === 'AbortError'
        ? 'Sending is taking longer than expected. Please email me directly if you need help.'
        : error.message === 'Failed to fetch'
          ? 'Please check your connection and try again. Your details are still here.'
          : error instanceof SyntaxError
            ? 'The enquiry service is temporarily unavailable. Please try again or email me directly.'
            : error.message;
      formError.hidden = false;
    } finally {
      clearTimeout(timeout);
      submitting = false;
      submit.disabled = false;
      submit.querySelector('span').textContent = 'Send enquiry';
      form.removeAttribute('aria-busy');
    }
  });
})();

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
[Use the reproduction skill](../skills/fx-cb91c2f0f6aa/SKILL.md).
