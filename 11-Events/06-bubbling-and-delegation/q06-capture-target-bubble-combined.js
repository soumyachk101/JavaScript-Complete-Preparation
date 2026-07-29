/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q06
   ============================================================= */

// ---- QUESTION ----
// What is the full listener order when capture and bubble listeners sit on the
// same chain of elements?

// ---- EXPLANATION ----
// The browser walks down through every ancestor firing capture listeners, then
// fires the listeners on the target, then walks back up firing bubble listeners.
// So the outermost capture listener runs first and the outermost bubble
// listener runs last - the order is a mirror around the target.
// The trap is expecting outer listeners to always run last; with capture they
// can also run first.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outerBox = document.getElementById("outerBox");
  const middleBox = document.getElementById("middleBox");
  const innerButton = document.getElementById("innerButton");

  outerBox.addEventListener("click", function () {
    console.log("capture outerBox");
  }, { capture: true });

  middleBox.addEventListener("click", function () {
    console.log("capture middleBox");
  }, { capture: true });

  innerButton.addEventListener("click", function () {
    console.log("target innerButton");
  });

  middleBox.addEventListener("click", function () {
    console.log("bubble middleBox");
  });

  outerBox.addEventListener("click", function () {
    console.log("bubble outerBox");
  });

  innerButton.click();
}

// ---- OUTPUT ----
// Browser: one click on the inner button produces the whole five step trip.
// Console: capture outerBox
//          capture middleBox
//          target innerButton
//          bubble middleBox
//          bubble outerBox

// ---- ANSWER ----
// The order is outside-in for capture, then the target, then inside-out for bubble.
