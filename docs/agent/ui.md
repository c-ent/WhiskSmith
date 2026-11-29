# UI direction

## Source of truth

The visual direction is implemented in `src/app/globals.css`, `src/app/page.tsx`, and `src/app/three/createScene.js` (with tokens documented in `DESIGN.md`).

## Visual language

- Deep espresso-roast radial stage (`#1e1715` → `#352822`) with drifting blurred ambient color fields.
- Lowercase warm cream (`#f5ecdc`) Fraunces serif wordmark (`whiskmith`) fixed top-left.
- Warm cream pill buttons and quiz options with deep ink (`#241b17`) text and amber (`#e8b86d`) accent/focus states.
- Transparent layered 3D drink surrounded by floating frosted dark-glass ingredient medallions (`src/app/three/ingredientIcons.js`).
- Large Fraunces display headlines paired with Manrope body and label typography.

## Responsive behavior

The layout uses a `100dvh` fixed shell (`overflow: hidden`), `440px` max-width bottom-anchored content column, `20px` horizontal gutters, safe-area-aware padding, and CSS `clamp()` sizing so desktop and mobile viewports fit without page scrolling.

## Motion

Motion includes staggered word reveals, option slide-ins, floating ingredient medallions, pointer tilt, fly-in ingredient arcs, splash particles, fizz/shimmer, and result confetti. `prefers-reduced-motion: reduce` disables continuous scene motion and collapses CSS/transition timings.

## Interaction

Controls are native `<button>` elements with 3px amber `:focus-visible` outlines. Decorative canvases, ambient blobs, and the 2D SVG fallback are marked `aria-hidden="true"`. Inactive screens use `aria-hidden` and `inert`, and `aria-live="polite"` announces question and result changes.
