# Architecture

## Single runtime source

`public/whiskmith-prototype.html` is the sole application implementation. The Next.js App Router provides only the document shell and serves the prototype at `/`.

## Boundaries

- `src/app/layout.tsx`: metadata and minimal document shell.
- `src/app/page.tsx`: full-viewport host for the prototype document.
- `src/app/globals.css`: reset and prototype background only.
- `public/whiskmith-prototype.html`: UI, state, quiz schema, persona formula, Three.js scene, animation loop, and clipboard action.

There are no React domain modules, PNG layer contracts, server APIs, storage systems, or route-level quiz/result states.

## Data flow

The prototype stores quiz state in its local in-document `S` object. Answer selection updates the current answer, triggers the corresponding animated scene change, advances the question, and ultimately computes the persona using the four-way `(answerIndex + questionIndex) % 4` tally.

## Rendering

The document creates one Three.js scene and one canvas. The scene contains the drink, procedural matcha mound, cards, particles, garnish objects, and effects. HTML sections provide accessible controls and text overlays. The scene handles WebGL setup failure by hiding the canvas; the HTML controls remain available.

## Assets and dependencies

The retired PNG asset tree, asset generators, React renderer, and legacy route modules were removed. The prototype retains its approved external font and pinned Three.js CDN references exactly as supplied.
