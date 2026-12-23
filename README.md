# CookAlong SPECS — hands-free recipe steps on your glasses

**Learn AR with SPECS (Round 3) · Snap Spectacles Lens, built with CLAD in Lens Studio**

Cooking is the test case AR glasses were made for: your hands are busy, your
eyes are on the pan, and the next step should be *in the world* — pinned above
the stove at real size, not on a phone you touch with floury fingers.
CookAlong shows one step at a time on a card anchored in front of the cooker,
a world-space timer ring for the current step, and pinch (or tap in preview)
to move on. One step, one glance, hands free.

## AR design choices (what the judges look for)
- **Shares your view:** the card sits where the cooking happens, not centred
  like a floating website.
- **Draws in the world:** step card + timer are world-anchored, real-size.
- **Leaves your body free:** pinch / voice-free, one interaction only
  (advance). No menus, no scrolling while your hands are in dough.

## Repo layout (what Devpost requires)
- `devpost/` — planning documents from the Devpost Learn skill pack
  (interview, design brief, AR design check, CLAD build log). **Required in
  the repo root by the rules.**
- `LensStudioProject/` — Lens Studio project assets & scripts. Open the
  folder in Lens Studio 5.25 (5.23.2 if sign-in fails), see
  `LensStudioProject/SETUP.md`.
- Reviewers will not clone/run the project: the **demo video (< 2 min)** of
  the Lens Studio preview is the proof. See `SUBMISSION.md`.

## Status / honest blocker
The scripts and planning docs are complete. Final assembly (creating the
`.lsproj`, wiring objects in the Lens Studio GUI, running CLAD + the Lens
Studio MCP, recording the preview) must be done in Lens Studio on
Windows/macOS — it cannot run on a Linux VM. Step-by-step: `SUBMISSION.md`.

License: MIT.
