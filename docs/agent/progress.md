---
name: full-prototype-replacement
summary: The approved HTML prototype is now the complete Whisksmith application and legacy runtime has been removed.
metadata:
  type: project
---

## Current task

Full replacement with the approved `public/whiskmith-prototype.html` application.

## State

- Legacy React quiz/result routes, PNG-layer renderer, data schema, tests, asset trees, and generators have been removed.
- `/` is the sole application route and hosts the approved prototype document.
- Product, architecture, UI, and roadmap documentation now describe the prototype schema.

## Verification

Passed:
- `pnpm test` — 1 homepage contract test
- `pnpm typecheck`
- `pnpm build` — only `/` and `/_not-found` remain
- `pnpm eslint src`

The prototype’s Three.js loop now respects `prefers-reduced-motion` for rotation, pointer tilt, ice motion, straw motion, and glitter rotation. Repository-wide `pnpm lint` still scans bundled `.agents/` design skill examples and reports their pre-existing errors; application source lint passes.

## Notes

- The old PNG assets, asset source tree, generators, React quiz/result routes, domain schema modules, renderer, and their tests were removed with the owner's authorization.
- `public/whiskmith-prototype.html` remains as the sole application source.
