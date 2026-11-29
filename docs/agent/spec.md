# Whiskmith specification

## Product

Whiskmith is a single-page interactive drink-persona experience. The approved prototype document is the complete product specification and runtime implementation.

## Flow

- Intro screen: “Craft your drink persona” and “Whisk Your Vibe”.
- Seven sequential questions, four options each, with progress and Back navigation.
- Each selection updates the animated drink immediately.
- Final screen shows one of four deterministic drink personas and the selected ingredient chips.
- “Save drink card” copies the persona and ingredient summary to the clipboard.
- “Retake quiz” resets the experience.

## Question schema

The seven question groups are morning/base, weekend/swirl, broken plans/drizzle, group chat/cream, soundtrack/powder, travel/garnish, and 3pm energy/ice or boba. The option labels, ingredient identifiers, colors, garnish identifiers, and persona copy are defined by `public/whiskmith-prototype.html`.

## Visual and motion requirements

The prototype document is authoritative. It uses one full-screen Three.js canvas with a procedural matcha mound, glass, liquid, foam, ice, pearls, garnishes, floating ingredient sprites, fly-in selection arcs, splash particles, dust, glitter, and confetti. CSS overlays provide the wordmark, controls, progress, live chips, and persona result.

`prefers-reduced-motion: reduce` must disable or minimize CSS motion and the prototype must remain usable without relying on animation.

## Out of scope

No PNG layer compositing, React quiz routes, accounts, backend, analytics, payments, ordering UI, or persistence.
