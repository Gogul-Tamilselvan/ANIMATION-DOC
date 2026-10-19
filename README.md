# Motion Atlas

A local source-linked visual library for all 36 projects in the parent workspace.

## Open

Double-click **START-LIBRARY.cmd**, or run `npm start` and open http://127.0.0.1:4173. Node.js is required. Browsing the prepared library does not need a dependency installation. The server listens only on your computer.

Search and filter by category, project, technology and verification status. Save favorites and collections in your browser. Each detail includes its original live context, source code, guide, AI reproduction skill and reusable player. Replay, pause, speed, viewport, scroll and target-focus controls are available. Supported original UI components expose actual variant, size and placement options.

## Coverage

The inventory has **5,334 source records**, including 4,209 motion/state/utility records and 1,125 static visual techniques. These are not 5,334 independent animations: related rules, states, breakpoints, synchronized scenes and duplicates retain source provenance.

All 36 primary scenes were built and browser exercised. Additional evidence covers 27 alternate pages, 14 case routes, 251 original UI compositions, nine extracted motion primitives, template fragments and the original procedural denim component. All records have guides, skills and context-player modules. All 1,807 original source files remain unchanged.

Read [coverage](documentation/COVERAGE.md) and [known issues](documentation/ISSUES.md). Discovery signals are reconciled; exhaustive visual fidelity, every conditional interaction and independent extraction of every record are not certified. A scene loading or selector matching does not prove an individual animation works.

## Reuse and limits

Per-record players retain the original scene and expose pause, resume, speed, focus, scroll and cleanup. See components/original-scene.mjs. Nine standalone original motion primitives and their dependencies are in [components/extracted](components/extracted/README.md). UI demos use original exports with neutral consuming content; preserve their utilities, providers, theme and styles when porting.

The browser adapter substitutes Next navigation/image/font interfaces while retaining original rendering logic. Licensed local providers restore 25 font families across 20 projects; original binary versions and exact metrics are not guaranteed. Missing private assets and original source bugs remain marked. Custom timers can retain source timing despite playback controls.

## Files

- public/: interface, scenes and playback bridge.
- source-references/: preserved source, assets and attribution.
- animations/: metadata, exact CSS where applicable and context players.
- components/: shared player and extracted primitives.
- skills/: source-specific AI instructions.
- documentation/: guides, coverage and issues.
- research/: audits, census, reconciliations and verification evidence.
- scripts/: build, server and validation utilities.

## Rebuild

Run `npm ci` only for rebuilding/testing. `npm run rebuild` rebuilds using retained audits. `npm test` exercises primary scenes; `npm run test:final` checks library controls and case routes. Focused check scripts live in scripts/. Run `node scripts/catalog.mjs` after checks to incorporate evidence, then `node scripts/report.mjs` for readable reports.

Rebuilding can reset focused previews to untested status; rerun their checks. New or changed projects require semantic audit and signal reconciliation as well as scanning. Automated matching alone cannot establish exhaustive discovery.

Original code, asset and font licenses remain with copied files. This library grants no additional rights to third-party materials.
