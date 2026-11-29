# Conventions

Read this when unsure how something is done here. Only rules that the linter, formatter and compiler do not enforce. A rule that a tool can enforce belongs in that tool's config, not here. Rules every session needs are in `AGENTS.md`.

## Assets and layering

- Asset filenames use lowercase snake_case with a slot prefix: `base_matcha.png`, `swirl_berry.png`, `filler_ice_cubes.png`, `topping_matcha_cream.png`, `garnish_strawberry.png`.
- Never place raw image paths (`"/assets/..."`) in components; always look up paths through `src/data/ingredients.ts`.
- Decide layout from container/viewport width, not user-agent sniffing.

## Data and errors

- Validate quiz answer payloads and ingredient IDs at the entry of `buildDrinkPersona()` and `resolveDrinkLayers()`.
- `exportDrinkCard()` catches image load failures and returns a typed result `{ ok: true, blob } | { ok: false, error }` instead of throwing unhandled rejections into the UI.

## Tests

- Tests sit beside the file they test (`*.test.ts` or `*.test.tsx`).
- Logic that depends on time or randomness takes `now` or an RNG function as an argument so tests stay deterministic.
- A bug fix comes with a test that fails without the fix.

## Comments and docs

- A comment says why the code is the way it is, not what a standard API does.
- No history in code comments: no dated notes, "used to", "was removed" or commit ids.
- Docs state facts plainly. Who decided what, and when, is in git history.
- Remove leftover code (unused files, exports, constants) instead of leaving a note that it is unused.
- A rule goes here after the same mistake has been corrected twice.
