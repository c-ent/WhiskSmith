# UI direction

## Source of truth

The complete visual direction is implemented in `public/whiskmith-prototype.html`. Do not recreate it with the retired React component system or PNG layers.

## Visual language

- Deep moss green radial stage with drifting blurred color fields.
- Lowercase cream serif wordmark.
- Warm cream controls and ingredient cards.
- Procedural green matcha mound supporting a transparent layered drink.
- Floating ingredient cards arranged around the drink.
- Large cream serif headline and compact sans-serif supporting copy.

## Responsive behavior

The prototype uses viewport-relative Three.js positioning and CSS `clamp()` sizing. It is intended to fill desktop and mobile viewports without page scrolling.

## Motion

The approved motion includes card floating, procedural scene movement, pointer response, animated ingredient arcs, splash particles, bubbling, glitter, garnish motion, word reveals, and result confetti. The prototype’s reduced-motion media query is the authoritative accessibility behavior.

## Interaction

Controls are native buttons with focus-visible outlines. Decorative canvas and ingredient sprites are hidden from assistive technology. The quiz exposes progress, Back, seven question prompts, answer buttons, live ingredient chips, and result actions.

## Intentional exception

Fraunces is retained because it is part of the user-approved supplied prototype. The overused-font detector finding for this value is intentionally suppressed at the narrow value level.
