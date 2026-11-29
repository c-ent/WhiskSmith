---
name: Whisksmith
description: A single-page interactive drink-persona experience built around a layered Three.js drink.
colors:
  espresso-stage: "#1e1715"
  roast-stage-light: "#352822"
  warm-cream: "#f5ecdc"
  cream-hover: "#fff8e6"
  deep-ink: "#241b17"
  warm-mute: "#cfc2b2"
  amber-accent: "#e8b86d"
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
    backgroundColor: "rgba(245, 236, 220, 0.08)"
    textColor: "{colors.warm-cream}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
---

# Design System: Whisksmith

## Overview

**Creative North Star: "The Café Ritual"**

Whisksmith turns a short personality quiz into a small, atmospheric ritual. A deep espresso-roast stage holds the procedural 3D drink as the visual anchor, while warm cream controls, amber highlights, and a lowercase serif wordmark make the experience feel tactile, calm, and slightly whimsical. The drink responds to every answer through layered liquid, puree, drizzle, foam, ice/boba, whipped swirl, shimmer, straw, garnish, particles, and motion.

The interface keeps the UI light and legible against the immersive stage. Display copy speaks in a warm editorial serif; actions and quiz choices use a practical rounded sans. Floating ingredient medallions, soft ambient color fields, fly-in arcs, splash particles, and result confetti provide authored moments without turning the quiz into a dense application shell.

**Key Characteristics:**
- Deep espresso-roast stage (`#1e1715` / `#352822`) with warm cream foreground controls.
- Procedural Three.js drink scene as the primary visual anchor (with 2D SVG fallback).
- Fraunces serif display voice paired with Manrope utility text.
- Pill-shaped, tactile actions and quiz choices.
- Motion responds to answers and respects `prefers-reduced-motion`.

## Colors

Tokens are defined in `src/app/globals.css`:

### Primary
- **Espresso Stage (`--bg`)** (`#1e1715`): Base stage, page background, and viewport `themeColor`.
- **Roast Stage Light (`--bg-two`)** (`#352822`): Lighter center of the radial stage and exported drink card.
- **Amber Accent (`--accent`)** (`#e8b86d`): Focus rings, selected quiz options, progress bar fill, and card ingredient highlight.

### Neutral
- **Warm Cream (`--cream`)** (`#f5ecdc`): Main foreground, button surfaces, serif wordmark, and chip text.
- **Cream Hover (`--cream-hover`)** (`#fff8e6`): Hover surface for cream buttons and options.
- **Deep Ink (`--ink`)** (`#241b17`): Text on cream controls.
- **Warm Mute (`--mute`)** (`#cfc2b2`): Supporting copy and secondary quiz metadata.

## Typography

**Display Font:** Fraunces (with Georgia, serif) via `next/font/google`
**Body & Label Font:** Manrope (with system-ui, sans-serif) via `next/font/google`

### Hierarchy
- **Display** (400, `clamp(40px, 7vw, 76px)`, 1): Intro and persona headlines with tight tracking (`-0.02em`).
- **Headline** (400, `clamp(24px, 4vw, 30px)`, 1.15): Quiz prompts, left-aligned within the quiz content column.
- **Title** (600, 26px): Lowercase `whiskmith` wordmark.
- **Body** (400, 16px, 1.5): Supporting copy, kept short and centered.
- **Label** (600, 13–16px, 1.2): Buttons, options, metadata, and ingredient chips.

## Layout

The experience is a full-screen, fixed composition with a `100dvh` shell and hidden page overflow. The Three.js canvas fills the viewport behind the interface. A fixed wordmark sits in the upper-left with responsive insets and safe-area support.

Screens are bottom-anchored, centered, and layered above the scene. The content column is capped at `440px`, with `20px` horizontal gutters and safe-area-aware bottom padding. An upward dark gradient scrim behind the active screen preserves text contrast without boxing the interface into a panel.

## Elevation & Depth

Depth is atmospheric rather than card-heavy. The Three.js scene creates depth through lighting, transmission, material roughness, transparent glass, procedural geometry, and drifting particles. Interface controls use soft offset shadows (`--shadow-btn`, `--shadow-btn-hover`, `--shadow-picked`); text uses `--shadow-text` over the stage.

## Components

- **Buttons:** Full pill (`999px`) with `16px 34px` padding. Primary uses warm cream surface and deep ink text; ghost uses transparent surface with a warm cream border. `:focus-visible` uses a 3px amber (`--accent`) outline.
- **Quiz Options:** Single-column stacked pill buttons with `10px` gaps, `16px 22px` padding, staggered entry, and amber highlight when selected.
- **Ingredient Chips:** Translucent cream background (`--chip-bg`) with `--chip-border`, pill radius, and `6px 14px` padding.
- **Progress Track:** 4px rounded capsule with `--track` background and amber-to-cream progress fill.
- **Floating Ingredient Medallions:** Canvas-generated frosted dark-glass medallions rendered in the Three.js scene (`src/app/three/ingredientIcons.js`), hidden from assistive technology.

## Do's and Don'ts

### Do:
- **Do** keep the dark espresso stage visible behind the interface.
- **Do** use Fraunces for display copy and Manrope for controls and utility text.
- **Do** preserve the full-screen, bottom-anchored composition and `440px` content cap.
- **Do** keep keyboard focus visible with the amber outline and honor `prefers-reduced-motion`.
- **Do** let the procedural drink remain the visual hero.

### Don't:
- **Don't** introduce shop controls, prices, cart actions, locations, accounts, or dashboard patterns.
- **Don't** replace the procedural Three.js scene with a PNG compositing stack.
- **Don't** turn the content column into a generic card or glass panel.
- **Don't** substitute a system display face for the Fraunces wordmark and display voice.
