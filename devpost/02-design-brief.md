# Design brief — CookAlong SPECS
## Experience
1. Look at the cooker -> a single step card is anchored above it:
   "Step 2 of 5 — Heat the pan, medium heat." + big timer ring (2:00).
2. Timer fills/empties in world space; gentle pulse at 0.
3. Pinch (Spectacles hand tracking) or tap (preview) -> next card.
4. Last step -> "Done. Enjoy!" card, total time shown.
## Rules we designed by
- One step per card, <= 9 words of instruction. If it needs a paragraph, it
  is two steps.
- Nothing important at the centre of view for more than a glance; card sits
  low-peripheral, above the work surface.
- Exactly one gesture. No menus while cooking.
- Works seated/standing, in the Lens Studio preview with mouse = pinch.
## Content model
Recipe = JSON list of {title, seconds}. Shipped sample: "Butter Toast &
Fried Egg" (5 steps). Swapping recipes = swapping the JSON, no code change.
## Risks
- Text legibility on SPECS -> large type, high contrast, short lines.
- Timer anxiety -> ring, not digits-first; digits are secondary.
