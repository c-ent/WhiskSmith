# Whiskmith prototype

The supplied HTML prototype is the complete application. It is intentionally a single full-screen browser experience with its own quiz state and Three.js scene.

## Runtime

- `/` serves `public/whiskmith-prototype.html` through the Next.js shell.
- The prototype owns the intro, seven-question quiz, animated drink assembly, four persona results, clipboard save action, and retake flow.
- Three.js is loaded by the prototype document from the pinned CDN URL used by the approved source document.
- No React quiz, PNG layer stack, account, backend, or persistence layer remains.

## Prototype schema

Seven questions map to visual drink choices:

1. Morning → matcha liquid variants
2. Weekend → fruit puree/swirl variants
3. Broken plans → drizzle/filler variants
4. Group chat → cream/foam variants
5. Soundtrack → powder/debris variants
6. Travel → garnish/insert variants
7. 3pm energy → ice/boba variants

Persona selection is deterministic: each answer contributes `(answerIndex + questionIndex) % 4` to one of four persona totals, and the highest total selects the result.

## Visual contract

The approved prototype document is the source of truth for the full-screen moss stage, responsive layout, procedural matcha mound, glass and layered drink, ingredient cards, lighting, particles, fly-in arcs, splash effects, confetti, pointer response, and reduced-motion CSS behavior.

## Verification

Run:

- `pnpm typecheck`
- `pnpm build`
- `pnpm test`
- `pnpm lint`
