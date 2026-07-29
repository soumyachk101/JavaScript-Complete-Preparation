/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q01
   ============================================================= */

// ---- QUESTION ----
// What are the three phases every DOM event travels through?

// ---- EXPLANATION ----
// An event does not just happen on one element. It first travels DOWN from
// document to the target - that is the capture phase. Then it is AT the
// target. Then it travels back UP to document - the bubble phase.
// Listeners are registered for the bubble phase by default, which is why
// most students never notice the capture trip happening first.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outerBox = document.getElementById("outerBox");
  const innerButton = document.getElementById("innerButton");

  outerBox.addEventListener("click", function (clickEvent) {
    console.log("1 capture on outerBox, target is", clickEvent.target.id);
  }, { capture: true });

  innerButton.addEventListener("click", function () {
    console.log("2 at target on innerButton");
  });

  outerBox.addEventListener("click", function () {
    console.log("3 bubble on outerBox");
  });

  innerButton.click();
}

// ---- OUTPUT ----
// Browser: clicking the inner button logs the same three lines in the same order.
// Console: 1 capture on outerBox, target is innerButton
//          2 at target on innerButton
//          3 bubble on outerBox

// ---- ANSWER ----
// Every event runs capture (down), then target, then bubble (up); default listeners
// only see the bubble phase.
