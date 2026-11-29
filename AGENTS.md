# Whisksmith

Whisksmith is a single-page interactive drink-persona experience implemented as a native React client page with a procedural Three.js scene, ten-question quiz, animated drink assembly, and four deterministic personas.

## Commands

- Install: `pnpm install`
- Dev server: `pnpm dev`
- Build: `pnpm build`
- Typecheck: `pnpm typecheck`
- Tests: `pnpm test`
- Source lint: `pnpm eslint src`

## Runtime

- `/` renders the React experience from `src/app/page.tsx` through the Next.js shell.
- The React page owns quiz state, typed question/persona data, Three.js scene lifecycle, animation choreography, result state, clipboard save action, and retake flow.
- The scene is client-only and disposes its renderer, geometries, and materials on unmount. There are no backend services, accounts, or persistence.

## Prototype schema

Ten questions map to the visual choices: morning/base, weekend/swirl, broken plans/drizzle, group chat/cream, soundtrack/powder, travel/garnish, 3pm energy/ice or boba, dessert vibe/whipped swirl & crunch, party entrance/fizz & shimmer, and finishing straw. Persona selection uses the deterministic `(answerIndex + questionIndex) % 4` tally and one of four persona definitions.

## Project boundaries

- Keep the React implementation as the visual and interaction source of truth. `public/whiskmith-prototype.html` is retained as historical reference only and is not embedded by the app.
- Preserve native keyboard controls and reduced-motion behavior.
- Do not reintroduce the retired PNG compositing, old ingredient catalog, or split quiz/result routes without an explicit new product decision.
- Do not commit secrets or generated build output.
- Format all commit messages as `<type>: <description>` using one of `feat`, `fix`, `chore`, `docs`, `refactor`, `style`, `test`, or `perf` (see `docs/agent/conventions.md`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
