# Conventions

Read this when unsure how something is done here. Only rules that the linter, formatter, and compiler do not enforce belong here; rules every session needs are in `AGENTS.md`.

## Scene and rendering

- Keep the procedural Three.js scene (`src/app/three/createScene.js`) and React UI (`src/app/page.tsx`) decoupled through the imperative API returned by `createScene(canvas, options)`.
- Always dispose Three.js renderer, geometries, and materials on unmount, and handle `webgl === false` or `onContextLost` by falling back to `DrinkFallback`.
- Respect `prefers-reduced-motion` via `useSyncExternalStore` in React and `setReducedMotion` on the scene API.
- Decide layout from viewport/container dimensions and CSS `clamp()`, not user-agent sniffing.

## Data, state, and errors

- Keep the 10-question schema (`Q`) and 4 persona definitions (`P`) in `src/app/data.js`, typed at the boundary in `src/app/page.tsx`.
- Guard `sessionStorage` (`whiskmith_state_v1`) and `navigator.clipboard.writeText` with `try/catch`; provide the selectable text fallback when clipboard access is blocked.
- `exportDrinkCard()` returns a boolean indicating whether the 720×960 PNG download succeeded rather than throwing into the UI.

## Accessibility and controls

- Keep native `<button>` elements with visible `:focus-visible` outlines, `aria-live` status updates, and `inert` + `aria-hidden` on inactive screens.
- Preserve keyboard shortcuts (`1`–`4` to select options, `Escape` to go back, `Enter` on intro) and focus management when advancing screens or questions.

## Tests

- Tests sit beside the file they test (`*.test.ts` or `*.test.tsx`, e.g., `src/app/page.test.tsx`).
- A bug fix comes with a test that fails without the fix.

## Comments and docs

- Comments explain why the code is the way it is, not what a standard API does.
- No history in code comments: no dated notes, "used to", "was removed", or commit IDs.
- Docs state current facts plainly; history belongs in git.
- Remove unused files, exports, and constants instead of leaving notes that they are unused.

## Commit messages

Use `<type>: <description>` for all commits:

| Type | Used For |
| :--- | :--- |
| **feat** | Adding a new feature |
| **fix** | Fixing a bug |
| **chore** | Maintenance, dependencies, build tasks, or config updates (no production code change) |
| **docs** | Documentation updates (README, comments) |
| **refactor** | Code restructuring that neither fixes a bug nor adds a feature |
| **style** | Formatting, missing semi-colons, whitespace (no code logic change) |
| **test** | Adding or updating tests |
| **perf** | Performance improvements |
