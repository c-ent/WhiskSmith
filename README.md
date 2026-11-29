# Whisksmith

Whisksmith is a single-page interactive drink-persona experience built with Next.js, React, TypeScript, and Three.js. Answer ten quick questions, watch each choice assemble a procedural 3D layered drink in real time, and discover one of four deterministic drink personas.

## Features

- **10-question interactive quiz** covering base, puree, drizzle, foam, powder, garnish, ice/boba, dessert vibe, party shimmer/fizz, and finishing straw.
- **Procedural Three.js drink scene** (`src/app/three/createScene.js`) with glass, layered liquids, foam, ice/boba, garnishes, whipped swirl, shimmer, straw, fly-in arcs, floating ingredient medallions (`src/app/three/ingredientIcons.js`), particles, and result confetti.
- **2D SVG fallback** (`DrinkFallback` in `src/app/page.tsx`) when WebGL is unavailable or context is lost.
- **Deterministic persona matching** using `(answerIndex + questionIndex) % 4` across four persona definitions (`src/app/data.js`).
- **Share & save** on the result screen: exports a 720×960 PNG drink card (`whiskmith-drink-card.png`) from the Three.js snapshot and copies the persona and ingredient list to the clipboard (with a selectable text fallback if clipboard access is blocked).
- **Accessibility & persistence**: keyboard shortcuts (`1`–`4` to pick an option, `Escape` to go back, `Enter` to start), `prefers-reduced-motion` support, focus management, and `sessionStorage` state restoration across refreshes.

## Project Structure

```text
src/app/
  layout.tsx               # App Router shell, Fraunces & Manrope fonts, metadata
  page.tsx                 # Quiz state, UI, WebGL/SVG fallback, PNG card export
  page.test.tsx            # Homepage & keyboard navigation tests (Vitest + RTL)
  globals.css              # Design tokens, layout, animations, reduced-motion rules
  data.js                  # 10-question schema (Q) and 4 persona definitions (P)
  three/
    createScene.js         # Imperative Three.js scene and animation loop
    ingredientIcons.js     # Procedural 2D canvas textures for ingredient medallions
public/
  whiskmith-prototype.html # Historical prototype reference (not served by the app)
docs/agent/                # Project specification, architecture, UI, and conventions docs
```

## Getting Started

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` in your browser.

## Scripts

- `pnpm dev` — start the Next.js development server
- `pnpm build` — create a production build
- `pnpm start` — run the production server
- `pnpm typecheck` — run TypeScript type checking (`tsc --noEmit`)
- `pnpm test` — run Vitest unit/component tests
- `pnpm eslint src` — lint application source files
