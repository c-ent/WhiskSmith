# Product: Whisksmith

<!-- impeccable:product-schema 1 -->

## Platform

web

## Product Purpose

Whisksmith is a single-page interactive drink-persona experience. A user enters through “Craft your drink persona,” answers seven quick questions, and watches each answer alter a shared Three.js drink scene. The finished result selects one of four deterministic personas, shows the chosen ingredient chips, and can be copied to the clipboard as a drink card summary.

## Capabilities and Constraints

- The React page at `/` owns the quiz state, typed question and persona data, Three.js scene lifecycle, animation choreography, result state, clipboard save action, and retake flow.
- Seven questions map to morning/base, weekend/swirl, broken plans/drizzle, group chat/cream, soundtrack/powder, travel/garnish, and 3pm energy/ice or boba.
- Persona selection is deterministic: each answer contributes `(answerIndex + questionIndex) % 4` to one of four persona totals, and the highest total selects the result.
- The experience preserves native keyboard controls and reduced-motion behavior.
- The scene is client-only and disposes its renderer, geometries, and materials on unmount.
- There are no backend services, accounts, or persistence after refresh.
- `public/whiskmith-prototype.html` is retained as historical reference only and is not embedded by the app.
- The product is not a shop, ordering flow, account system, dashboard, backend, or PNG-layer compositor. Do not reintroduce the retired PNG compositing, old ingredient catalog, or split quiz/result routes without an explicit product decision.

## Brand Commitments

- The product name is Whisksmith.
- The approved experience uses the phrase “Craft your drink persona.”
- The visual experience remains rooted in a deep moss stage, warm cream UI, serif wordmark, procedural matcha mound, transparent layered drink, floating ingredient cards, particles, lighting, pointer response, fly-in effects, and result confetti.

## Evidence on Hand

- The current implementation is in `src/app/page.tsx` and `src/app/globals.css`.
- `public/whiskmith-prototype.html` is the historical prototype and visual reference.
- Verification commands are documented in `AGENTS.md`: `pnpm typecheck`, `pnpm build`, `pnpm test`, and `pnpm eslint src`.
