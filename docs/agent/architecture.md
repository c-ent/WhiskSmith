# Architecture

## Overview

Whisksmith is a single-page Next.js App Router application. `/` (`src/app/page.tsx`) renders the entire interactive React experience and mounts a full-viewport procedural Three.js scene behind the UI.

## Modules

- `src/app/layout.tsx`: Root layout, Google Fonts (`Fraunces` and `Manrope`), metadata, and viewport configuration.
- `src/app/page.tsx`: Client component owning screen state (`intro` | `quiz` | `result`), `sessionStorage` persistence (`whiskmith_state_v1`), keyboard navigation, reduced-motion subscription, `DrinkFallback` 2D SVG, `exportDrinkCard` PNG generator, and clipboard/fallback copy.
- `src/app/data.js`: 10-question schema (`Q`) and 4 deterministic persona definitions (`P`).
- `src/app/three/createScene.js`: Imperative Three.js scene lifecycle, lighting, glass, layered liquids, puree, drizzle, foam, ice/boba, whipped swirl & crunch, shimmer/fizz, straw, garnishes, floating ingredient medallions, fly-in arcs, particles, confetti, pointer tilt, `snapshot()`, and `dispose()`.
- `src/app/three/ingredientIcons.js`: `createIngredientTexture(THREE, symbol)` generating 512×512 procedural 2D canvas illustrations on frosted dark-glass medallions.
- `src/app/globals.css`: Design tokens, layout, screen transitions, and `prefers-reduced-motion` rules.
- `public/whiskmith-prototype.html`: Retained as historical reference only; not served or embedded by the app.

There are no backend services, user accounts, split quiz/result routes, or PNG layer-compositing assets.

## Data flow

Quiz state (`screen`, `index`, `answers`) lives in React state in `src/app/page.tsx` and is mirrored to `sessionStorage` (`whiskmith_state_v1`). Selecting an option updates `answers`, pushes the new answers to `scene.current`, triggers the fly-in animation (`launch`), and advances to the next question or to `result`. Persona selection computes the four-way `(answerIndex + questionIndex) % 4` tally via `useMemo`.

## Rendering

`createScene` initializes a single `THREE.WebGLRenderer` on `#c` with `ACESFilmicToneMapping` and an environment PMREM scene. If WebGL initialization fails or context is lost, the canvas is hidden and `DrinkFallback` renders a 2D SVG cup reflecting the user's current base, puree, foam, and straw choices.
