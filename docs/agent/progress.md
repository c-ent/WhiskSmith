---
name: whisksmith-react-app
summary: Whisksmith runs as a native React + Three.js Next.js application with 10 questions, 4 personas, WebGL fallback, and PNG card export.
metadata:
  type: project
---

## Current state

- `/` (`src/app/page.tsx`) renders the native React experience with the imperative Three.js scene (`src/app/three/createScene.js`) and procedural ingredient medallions (`src/app/three/ingredientIcons.js`).
- `public/whiskmith-prototype.html` is retained as historical reference only.
- `README.md`, `PRODUCT.md`, `DESIGN.md`, and `docs/agent/*` are aligned with the current React + Three.js implementation.

## Verification

- `pnpm test` — Vitest component tests in `src/app/page.test.tsx`
- `pnpm typecheck` — `tsc --noEmit`
- `pnpm eslint src` — ESLint on `src/`
- `pnpm build` — Next.js production build
