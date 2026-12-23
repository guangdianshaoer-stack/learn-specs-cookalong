# Lens Studio setup (do this on Windows/macOS)
1. Install Lens Studio **5.25** (fallback 5.23.2 if developer sign-in fails),
   Node.js, Git; install the Lens Studio MCP + CLAD plugin per the hackathon
   Resources tab.
2. Create a new Spectacles project, then copy this folder's `Assets/` in.
3. Scene objects:
   - `StepCard` (Screen/World text + background panel) -> attach
     `CookAlongController.js`, link the Text component + `TimerRing` object.
   - Add a pinch interaction (Spectacles Interaction Kit: PinchButton or
     InteractionManager) and call the controller's `advance()` on pinch;
     in Preview, a mouse click / Space key also calls `advance()`.
4. Press Preview: cook the sample recipe end-to-end; record < 2 min video.
