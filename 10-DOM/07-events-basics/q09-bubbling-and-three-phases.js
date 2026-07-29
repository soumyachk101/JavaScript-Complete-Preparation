/* =============================================================
   10-DOM / 07-events-basics / Q09
   ============================================================= */

// ---- QUESTION ----
// What are the three phases of an event, and what does bubbling mean?

// ---- EXPLANATION ----
// An event travels in three phases: capturing (window down to the target),
// target (on the element itself), then bubbling (target back up to window).
// By default addEventListener listens during the bubbling phase, so a click
// on a button also reaches its parents, grandparents and document.
// event.eventPhase reports 1, 2 or 3 for the current phase.
// Bubbling is what makes a single listener on a parent able to serve many children.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outerBox = document.getElementById("outerBox");
  const innerBox = document.getElementById("innerBox");
  const innerButton = document.getElementById("innerButton");

  function logPhase(clickEvent) {
    console.log(clickEvent.currentTarget.id, "- phase:", clickEvent.eventPhase);
  }

  innerButton.addEventListener("click", logPhase);
  innerBox.addEventListener("click", logPhase);
  outerBox.addEventListener("click", logPhase);

  innerButton.click();
}

// ---- OUTPUT ----
// Browser: one click on the inner button lights up all three nested listeners.
// Console: innerButton - phase: 2
//          innerBox - phase: 3
//          outerBox - phase: 3

// ---- ANSWER ----
// Events go capture -> target -> bubble, and bubbling carries a click from the child up through every ancestor.
