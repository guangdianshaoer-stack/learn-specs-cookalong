// CookAlongController.js — Lens Studio JavaScript (Spectacles)
// One step at a time, world-anchored. Pinch / tap / Space -> advance().
// Attach to the StepCard object; set the Text component + TimerRing in
// the Inspector (inputs below). Recipe data is plain JSON-like data so a
// new recipe never needs new code.

// @input Component.Text stepText
// @input Component.Text timerText
// @input SceneObject timerRing
// @input SceneObject doneCard

var RECIPE = [
  { title: "Melt butter in the pan", seconds: 60 },
  { title: "Toast the bread, both sides", seconds: 120 },
  { title: "Crack the egg into the pan", seconds: 30 },
  { title: "Fry until the white sets", seconds: 180 },
  { title: "Plate, salt, and eat", seconds: 0 }
];

var step = 0;
var left = RECIPE[0].seconds;
var finished = false;

function render() {
  var s = RECIPE[step];
  script.stepText.text = "Step " + (step + 1) + " of " + RECIPE.length + "\n" + s.title;
  script.timerText.text = left > 0 ? String(Math.floor(left / 60)) + ":" + ("0" + (left % 60)).slice(-2) : "";
  if (script.timerRing) {
    var total = Math.max(s.seconds, 1);
    script.timerRing.getTransform().setLocalScale(new vec3(1, Math.max(left / total, 0.02), 1));
  }
}

// Public: wire this to Pinch (Spectacles Interaction Kit) and to a
// preview-friendly tap/key event in Lens Studio.
script.advance = function () {
  if (finished) return;
  if (step >= RECIPE.length - 1) {
    finished = true;
    script.stepText.text = "Done. Enjoy!";
    script.timerText.text = "";
    if (script.doneCard) script.doneCard.enabled = true;
    return;
  }
  step += 1;
  left = RECIPE[step].seconds;
  render();
};

var updateEvent = script.createEvent("UpdateEvent");
updateEvent.bind(function (eventData) {
  if (finished || left <= 0) return;
  left = Math.max(0, left - eventData.getDeltaTime());
  render();
});

render();
