# Whisksmith specification

## Product

Whisksmith is a single-page interactive drink-persona experience implemented in React (`src/app/page.tsx`) with a procedural Three.js scene (`src/app/three/createScene.js`).

## Flow

- Intro screen: “Craft your drink persona” and “Whisk Your Vibe” (or `Enter`).
- Ten sequential questions, four options each, with progress bar, Back navigation (`Escape` or button), and live ingredient chips.
- Each selection updates the animated 3D drink immediately (or 2D SVG fallback when WebGL is unavailable).
- Result screen shows one of four deterministic drink personas and the ten selected ingredient chips.
- “Save drink card” exports a 720×960 PNG (`whiskmith-drink-card.png`) when a WebGL snapshot is available and copies the persona and ingredient recipe to the clipboard (with a selectable `<textarea>` fallback if clipboard write is blocked).
- “Retake quiz” resets the experience to question 1.

## Question schema

Ten questions in `src/app/data.js` (`Q`) map to:

1. Morning → base liquid
2. Weekend → fruit puree
3. Broken plans → drizzle
4. Group chat → foam/cream
5. Soundtrack → powder/dust
6. Travel → garnish
7. 3pm energy → ice or boba pearls
8. Dessert vibe → whipped swirl & crunch
9. Party entrance → fizz & shimmer
10. Finishing straw → striped/metallic straw

Persona selection (`P`) is deterministic: each answer adds 1 to `tally[(answerIndex + questionIndex) % 4]`, and the highest total selects the persona.

## Visual and motion requirements

The Three.js canvas renders a transparent layered glass, procedural liquids, foam, ice/boba, garnishes, floating ingredient medallions, fly-in selection arcs, splash particles, dust, glitter, and result confetti. `prefers-reduced-motion: reduce` minimizes transition delays and disables continuous motion in both CSS and the Three.js render loop.

## Out of scope

No PNG layer compositing, split `/quiz` or `/result` routes, accounts, backend services, analytics, payments, or ordering UI.
