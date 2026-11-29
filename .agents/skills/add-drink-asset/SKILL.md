---
name: add-drink-asset
description: Use when adding a new drink ingredient layer PNG (base liquid, swirl, filler, topping, debris, insertable, or garnish) to Whiskmith.
---

# Add a Drink Layer Asset

Follow these steps whenever adding a new ingredient option so canvas alignment and quiz mapping stay intact.

1. Confirm the transparent PNG matches the required envelope for its Z-index slot in `docs/agent/ui.md`:
   - Cup (`Z-50`): `500x900`
   - Interior liquids, swirls, fillers (`Z-10` to `Z-40`): `480x800` matching `empty_cup.png` taper
   - Over-rim toppings, debris, garnishes (`Z-60`, `Z-70`, `Z-90`): `520x300`
   - Insertables (`Z-80`): `150x600`
2. Place the file in `public/assets/layers/<slot>/<slot>_<name>.png` using lowercase snake_case.
3. Register the asset entry (id, label, slot, zIndex from `LAYER_Z_INDEX`, imagePath, flavorTags) in `src/data/ingredients.ts`.
4. Wire the asset ID to a quiz answer option in `src/data/questions.ts`.
5. Add or update unit test coverage in `src/data/ingredients.test.ts` and `src/lib/drink-engine.test.ts`.
6. Run `pnpm build`, `pnpm typecheck`, and `pnpm test`, then update `docs/agent/progress.md`.
