/* =============================================================
   11-Events / 01-listener-basics / Q03
   ============================================================= */

// ---- QUESTION ----
// What is the difference between the options object and the old boolean
// third argument of `addEventListener`?

// ---- EXPLANATION ----
// The original API only had a boolean called useCapture: true meant listen
// during the capture phase, false meant the bubble phase.
// Modern code passes an object instead: { capture: true } means the same
// thing, and the object can also carry once, passive and signal.
// Passing true is exactly equal to passing { capture: true }, so both styles
// work. The trap is thinking the boolean means something else, such as
// "stop bubbling", which it never did.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const captureBox = document.getElementById("captureBox");
  const captureChild = document.getElementById("captureChild");

  captureBox.addEventListener("click", function () {
    console.log("old style: boolean true means capture");
  }, true);

  captureBox.addEventListener("click", function () {
    console.log("new style: { capture: true } means the same thing");
  }, { capture: true });

  captureChild.addEventListener("click", function () {
    console.log("the child itself is the target");
  });

  captureChild.click();
}

// ---- OUTPUT ----
// Browser: clicking the inner Capture child button logs three lines.
// Console: old style: boolean true means capture
//          new style: { capture: true } means the same thing
//          the child itself is the target

// ---- ANSWER ----
// The boolean is just a shorthand for { capture: ... }; the options object is
// preferred because it also unlocks once, passive and signal.
