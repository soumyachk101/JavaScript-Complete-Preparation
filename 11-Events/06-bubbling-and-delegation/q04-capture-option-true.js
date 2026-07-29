/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you register a listener for the capture phase with { capture: true }?

// ---- EXPLANATION ----
// addEventListener takes an options object as its third argument. Passing
// { capture: true } moves that listener from the trip up to the trip down,
// so it runs BEFORE anything inside it.
// The capture flag is part of the listener identity: removeEventListener must
// be given the same flag or the listener will not be removed.
// The trap is thinking capture changes the target - it does not, only the timing.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outerBox = document.getElementById("outerBox");
  const innerButton = document.getElementById("innerButton");

  outerBox.addEventListener("click", function () {
    console.log("outerBox capture listener runs first");
  }, { capture: true });

  outerBox.addEventListener("click", function () {
    console.log("outerBox bubble listener runs last");
  });

  innerButton.addEventListener("click", function () {
    console.log("innerButton runs in between");
  });

  innerButton.click();
}

// ---- OUTPUT ----
// Browser: nothing visible; the ordering shows up in the console.
// Console: outerBox capture listener runs first
//          innerButton runs in between
//          outerBox bubble listener runs last

// ---- ANSWER ----
// { capture: true } makes an ancestor listener run on the way down, before the
// target and before any bubbling listener.
