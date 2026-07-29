/* =============================================================
   10-DOM / 07-events-basics / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you listen during the capturing phase instead of the bubbling phase?

// ---- EXPLANATION ----
// Pass { capture: true } as the third argument (or the older shorthand `true`)
// and the listener fires on the way DOWN, before the target is reached.
// So a capturing listener on an outer element runs BEFORE the button's own
// listener, while a bubbling one on the same element runs after.
// Capture is useful when a wrapper must inspect or block an event before any
// inner component sees it.
// Remember: capture is part of the listener's identity for removeEventListener.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outerBox = document.getElementById("outerBox");
  const innerButton = document.getElementById("innerButton");

  outerBox.addEventListener("click", function () {
    console.log("outerBox CAPTURING (runs first)");
  }, { capture: true });

  outerBox.addEventListener("click", function () {
    console.log("outerBox bubbling (runs last)");
  });

  innerButton.addEventListener("click", function () {
    console.log("innerButton at the target");
  });

  innerButton.click();
}

// ---- OUTPUT ----
// Browser: clicking the inner button runs the outer listeners around it, in that order.
// Console: outerBox CAPTURING (runs first)
//          innerButton at the target
//          outerBox bubbling (runs last)

// ---- ANSWER ----
// { capture: true } makes the listener fire on the way down, before the target's own handler.
