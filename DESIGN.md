---
name: Whisksmith
description: A single-page interactive drink-persona experience built around a layered Three.js drink.
colors:
  moss-stage: "#233420"
  moss-stage-light: "#3b4f33"
  warm-cream: "#f3ead6"
  deep-ink: "#22301d"
  sage-muted: "#c4cfae"
  matcha-accent: "#b7e08a"
  matcha-field: "#6f9c4a"
  berry-field: "#d86a86"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(40px, 7vw, 76px)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(24px, 4vw, 30px)"
    fontWeight: 400
    lineHeight: 1.15
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.2
rounded:
  pill: "999px"
  progress: "4px"
spacing:
  screen-gutter: "20px"
  button-x: "34px"
  button-y: "16px"
  option-x: "22px"
  option-y: "16px"
components:
  primary-button:
    backgroundColor: "{colors.warm-cream}"
    textColor: "{colors.deep-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "{spacing.button-y} {spacing.button-x}"
  ghost-button:
    backgroundColor: "transparent"
    textColor: "{colors.warm-cream}"
    rounded: "{rounded.pill}"
    padding: "{spacing.button-y} {spacing.button-x}"
  quiz-option:
    backgroundColor: "{colors.warm-cream}"
    textColor: "{colors.deep-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "{spacing.option-y} {spacing.option-x}"
  ingredient-chip:
    backgroundColor: "transparent"
    textColor: "{colors.warm-cream}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
---

# Design System: Whisksmith

## Overview

**Creative North Star: "The Moss-Garden Ritual"**

Whisksmith turns a short personality quiz into a small, atmospheric ritual. A deep moss-green stage holds the procedural drink as the visual anchor, while warm cream controls and a lowercase serif wordmark make the experience feel tactile, calm, and slightly whimsical. The drink is not a background illustration: it responds to answers through layered liquid, foam, garnish, ice, particles, and motion.

The interface keeps the UI light and legible against the immersive stage. Display copy speaks in a warm editorial serif; actions and quiz choices use a practical rounded sans. Floating ingredient cards, soft color fields, fly-in arcs, splash particles, and result confetti provide authored moments without turning the quiz into a dense application shell.

**Key Characteristics:**
- Deep moss stage with warm cream foreground controls.
- Procedural drink scene as the primary visual anchor.
- Serif display voice paired with Manrope utility text.
- Pill-shaped, tactile actions and quiz choices.
- Motion responds to answers and respects reduced-motion settings.

## Colors

The palette is a botanical stage with a warm paper foreground and a restrained matcha highlight. The berry field is atmospheric decoration, not a primary interaction color.

### Primary
- **Deep Moss Stage** (#233420): The base stage and page background.
- **Moss Stage Light** (#3b4f33): The lighter center of the responsive radial stage.
- **Matcha Accent** (#b7e08a): Focus rings, selected quiz options, and progress emphasis.

### Secondary
- **Matcha Field** (#6f9c4a): The drifting botanical color field behind the drink.
- **Berry Field** (#d86a86): A low-opacity counterpoint in the drifting background atmosphere.

### Neutral
- **Warm Cream** (#f3ead6): Main foreground, button surfaces, serif wordmark, and ingredient-chip border.
- **Deep Ink** (#22301d): Text on cream controls.
- **Sage Muted** (#c4cfae): Supporting copy and secondary quiz metadata.

### Named Rules
**The Moss-First Rule.** The stage owns the canvas; cream and matcha accents should remain readable accents rather than flattening the moss atmosphere.

## Typography

**Display Font:** Fraunces (with Georgia, serif)
**Body Font:** Manrope (with system-ui, sans-serif)
**Label/Mono Font:** Manrope (with system-ui, sans-serif)

**Character:** Fraunces supplies a warm, expressive editorial voice for the wordmark and prompts. Manrope keeps controls, progress metadata, and supporting copy crisp and approachable.

### Hierarchy
- **Display** (400, `clamp(40px, 7vw, 76px)`, 1): Intro and persona headlines; use tight tracking (`-0.02em`).
- **Headline** (400, `clamp(24px, 4vw, 30px)`, 1.15): Quiz prompts, left-aligned within the quiz content column.
- **Title** (600, 26px, default line-height): Lowercase `whiskmith` wordmark.
- **Body** (400, 16px, 1.5): Supporting copy, kept short and centered in the experience.
- **Label** (600, 13–16px, 1.2): Buttons, options, metadata, and ingredient labels.

### Named Rules
**The Two-Voice Rule.** Use Fraunces for authored statements and Manrope for actions, metadata, and utility text; do not reverse their roles.

## Layout

The experience is a full-screen, fixed composition with a `100dvh` shell and hidden page overflow. The Three.js canvas fills the viewport behind the interface. A fixed wordmark sits in the upper-left with a responsive `clamp(20px, 4vw, 48px)` inset and safe-area support.

Screens are bottom-anchored, centered, and layered above the scene. The content column is capped at `440px`, with `20px` horizontal gutters and safe-area-aware bottom padding. An upward dark gradient behind the active screen preserves text contrast without boxing the interface into a panel. The quiz uses a compact top row, a 4px progress track, a prompt, a single-column option list, and a wrapping ingredient-chip row. The result keeps the same column and replaces the quiz controls with save and retake actions.

## Elevation & Depth

Depth is atmospheric and responsive rather than card-heavy. The scene creates the main depth through Three.js lighting, transmission, material roughness, transparent glass, procedural geometry, and drifting particles. Interface controls use soft offset shadows with blur; hover raises the control rather than adding a hard border or block shadow. Text uses a restrained dark text shadow so it remains legible over the scene.

### Shadow Vocabulary
- **Action lift** (`0 8px 24px #0004`): Resting shadow for cream buttons.
- **Action hover lift** (`0 14px 30px #0006`): Elevated hover state paired with a small upward transform.
- **Scene text support** (`0 2px 12px #0008`): Legibility support for headings, supporting copy, and chips over the stage.

### Named Rules
**The Scene-Does-the-Lifting Rule.** Do not introduce generic floating cards or hard-edged panels when the drink scene, gradient veil, and control shadows already establish depth.

## Shapes

The form language is deliberately soft and continuous. Actions, quiz options, progress tracks, and chips use pill geometry (`999px`); the progress track is a compact 4px capsule. There are no visible card borders around the main content column. The only recurring line treatment is the translucent cream outline around ingredient chips and the cream outline of the ghost action.

## Components

### Buttons
- **Shape:** Full pill (`999px`) with generous horizontal padding (`16px 34px`).
- **Primary:** Warm cream surface with deep ink text; 600-weight Manrope at 16px.
- **Hover / Focus:** Hover lifts and slightly enlarges the button with a soft shadow; `:focus-visible` uses a 3px matcha outline with 3px offset.
- **Secondary / Ghost:** Transparent surface with a 1.5px warm cream border and warm cream text.

### Quiz Options
- **Shape:** Full pill (`999px`), single-column stacked list with 10px gaps.
- **Default:** Warm cream surface, deep ink text, left-aligned label, `16px 22px` padding.
- **Hover / Selected:** Hover shifts slightly right and warms the surface; selected options use matcha accent and a small scale increase.
- **Motion:** Options enter from the left with staggered delays; the reduced-motion rule collapses the animation duration.

### Chips
- **Style:** Transparent ingredient labels with a 1px translucent warm cream border, full pill radius, and `6px 14px` padding.
- **State:** Chips wrap in a centered row and pop in as ingredients are selected. They remain readable over the moss stage with a restrained text shadow.

### Progress Track
- **Shape:** 4px rounded capsule with clipped overflow.
- **Style:** Low-contrast translucent cream track with a matcha-to-cream progress fill.
- **Behavior:** Fill width reflects the current question and transitions smoothly between steps.

### Cards / Containers
- **Floating ingredient cards:** Canvas-generated cream cards are part of the Three.js scene and act as atmospheric ingredient cues, not DOM containers.
- **Interface container:** The `440px` content-width wrapper is structural only; it has no standalone surface, border, or shadow.

## Do's and Don'ts

### Do:
- **Do** keep the moss stage visible as the dominant field behind the interface.
- **Do** use Fraunces for display copy and Manrope for controls and utility text.
- **Do** preserve the full-screen, bottom-anchored composition and `440px` content cap.
- **Do** use soft blurred depth and scene lighting instead of hard offset shadows.
- **Do** keep keyboard focus visible with a matcha outline and honor reduced motion.
- **Do** let the procedural drink remain the visual hero.

### Don't:
- **Don't** introduce shop controls, prices, cart actions, locations, accounts, or dashboard patterns.
- **Don't** replace the procedural Three.js scene with a PNG compositing stack.
- **Don't** turn the content column into a generic card or glass panel.
- **Don't** use the berry atmospheric field as a primary button or status color.
- **Don't** substitute a system display face for the approved Fraunces wordmark and display voice.
