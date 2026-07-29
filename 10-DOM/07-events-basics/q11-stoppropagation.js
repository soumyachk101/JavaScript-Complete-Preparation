/* =============================================================
   10-DOM / 07-events-basics / Q11
   ============================================================= */

// ---- QUESTION ----
// What does `event.stopPropagation()` do?

// ---- EXPLANATION ----
// stopPropagation stops the event from travelling any further up (or down)
// the tree, so ancestor listeners never run.
// It does NOT stop other listeners on the SAME element - those still fire.
// It also does not prevent the default browser action; that is preventDefault.
// Use it sparingly: an event that never reaches document can break outside
// click handlers such as "close this dropdown when clicking elsewhere".

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outerBox = document.getElementById("outerBox");
  const innerButton = document.getElementById("innerButton");

  innerButton.addEventListener("click", function (clickEvent) {
    clickEvent.stopPropagation();
    console.log("innerButton handled it and stopped propagation.");
  });

  innerButton.addEventListener("click", function () {
    console.log("Second listener on the SAME button still runs.");
  });

  outerBox.addEventListener("click", function () {
    console.log("outerBox never sees this click.");
  });

  innerButton.click();
}

// ---- OUTPUT ----
// Browser: clicking the inner button no longer triggers the outer box listener.
// Console: innerButton handled it and stopped propagation.
//          Second listener on the SAME button still runs.

// ---- ANSWER ----
// stopPropagation blocks ancestors from receiving the event, but not the other listeners on the same element.
