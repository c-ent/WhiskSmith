# Product: Whisksmith

<!-- impeccable:product-schema 1 -->

## Platform

web

## Product Purpose

Whisksmith is a single-page interactive drink-persona experience. A user enters through “Craft your drink persona,” answers ten quick questions, and watches each answer alter a shared Three.js drink scene. The finished result selects one of four deterministic personas, shows the chosen ingredient chips, and lets the user save a PNG drink card and copy their recipe summary to the clipboard.

## Capabilities and Constraints

- The React client page at `/` (`src/app/page.tsx`) owns the quiz state, Three.js scene lifecycle, 2D SVG fallback (`DrinkFallback`), animation choreography, result state, PNG drink card export, clipboard save action, and retake flow.
- Ten questions (`src/app/data.js`) map to: morning/base, weekend/puree, broken plans/drizzle, group chat/foam, soundtrack/powder, travel/garnish, 3pm energy/ice or boba, dessert vibe/whipped swirl & crunch, party entrance/fizz & shimmer, and finishing straw.
- Persona selection is deterministic: each answer contributes `(answerIndex + questionIndex) % 4` to one of four persona totals, and the highest total selects the result.
- The experience preserves native keyboard controls (`1`–`4`, `Escape`, `Enter`) and `prefers-reduced-motion` behavior.
- The scene is client-only and disposes its renderer, geometries, and materials on unmount. When WebGL is unavailable or context is lost, a 2D SVG drink fallback renders instead.
- Quiz progress is stored in `sessionStorage` (`whiskmith_state_v1`) for the current browser session; there are no backend services or user accounts.
- `public/whiskmith-prototype.html` is retained as historical reference only and is not embedded by the app.
- The product is not a shop, ordering flow, account system, dashboard, backend, or PNG-layer compositor. Do not reintroduce retired PNG layer compositing or split quiz/result routes without an explicit product decision.

## Brand Commitments

- The product name is Whisksmith (`whiskmith` wordmark).
- The approved experience uses the phrase “Craft your drink persona.”
- The visual experience features a dark espresso/roast radial stage, warm cream UI, Fraunces serif wordmark and headlines, transparent layered 3D drink, floating ingredient medallions, particles, lighting, pointer response, fly-in effects, and result confetti.

## Evidence on Hand

- Implementation: `src/app/page.tsx`, `src/app/globals.css`, `src/app/data.js`, `src/app/three/createScene.js`, `src/app/three/ingredientIcons.js`.
- Historical reference: `public/whiskmith-prototype.html`.
- Verification commands: `pnpm typecheck`, `pnpm build`, `pnpm test`, and `pnpm eslint src`.
