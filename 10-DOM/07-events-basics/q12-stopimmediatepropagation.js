/* =============================================================
   10-DOM / 07-events-basics / Q12
   ============================================================= */

// ---- QUESTION ----
// How is `stopImmediatePropagation()` different from `stopPropagation()`?

// ---- EXPLANATION ----
// stopPropagation stops ancestors but lets the remaining listeners on the
// same element finish.
// stopImmediatePropagation stops those too - every listener registered after
// the current one on this element is skipped, and ancestors get nothing.
// Order matters: only listeners added AFTER the calling one are cancelled.
// Reach for it when one handler must claim the event completely, for example
// a modal overlay swallowing a click.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outerBox = document.getElementById("outerBox");
  const innerButton = document.getElementById("innerButton");

  innerButton.addEventListener("click", function (clickEvent) {
    console.log("First listener runs and claims the event.");
    clickEvent.stopImmediatePropagation();
  });

  innerButton.addEventListener("click", function () {
    console.log("Second listener on the same button - skipped.");
  });

  outerBox.addEventListener("click", function () {
    console.log("outerBox - also skipped.");
  });

  innerButton.click();
}

// ---- OUTPUT ----
// Browser: clicking the inner button triggers exactly one handler in the whole page.
// Console: First listener runs and claims the event.

// ---- ANSWER ----
// stopImmediatePropagation also cancels the later listeners on the same element, not just the ancestors.
