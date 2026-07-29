/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q02
   ============================================================= */

// ---- QUESTION ----
// In what order do bubbling listeners run from the clicked element upwards?

// ---- EXPLANATION ----
// Bubbling starts at the deepest element that was actually hit and walks up
// the ancestor chain one step at a time: element -> parent -> grandparent ->
// body -> html -> document -> window.
// Each ancestor gets the SAME event object, so clickEvent.target still points
// at the deepest element while clickEvent.currentTarget changes at every step.
// The trap is reading target when you meant currentTarget.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const innerButton = document.getElementById("innerButton");
  const middleBox = document.getElementById("middleBox");
  const outerBox = document.getElementById("outerBox");

  function logStep(stepName) {
    return function (clickEvent) {
      console.log(stepName, "- target is still", clickEvent.target.id);
    };
  }

  innerButton.addEventListener("click", logStep("innerButton"));
  middleBox.addEventListener("click", logStep("middleBox"));
  outerBox.addEventListener("click", logStep("outerBox"));
  document.body.addEventListener("click", logStep("body"));
  document.addEventListener("click", logStep("document"));

  innerButton.click();
}

// ---- OUTPUT ----
// Browser: one click on the inner button wakes up five listeners.
// Console: innerButton - target is still innerButton
//          middleBox - target is still innerButton
//          outerBox - target is still innerButton
//          body - target is still innerButton
//          document - target is still innerButton

// ---- ANSWER ----
// Bubbling runs deepest first and climbs to document; target stays the same the
// whole way while currentTarget moves.
