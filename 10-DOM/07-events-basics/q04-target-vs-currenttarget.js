/* =============================================================
   10-DOM / 07-events-basics / Q04
   ============================================================= */

// ---- QUESTION ----
// What is the difference between `event.target` and `event.currentTarget`?

// ---- EXPLANATION ----
// target = the deepest element the event actually started on (what you clicked).
// currentTarget = the element whose listener is running right now.
// On a plain button with its own listener they are the same element, so the
// difference only shows up once the event travels up to a parent.
// This one distinction is the whole basis of event delegation.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outerBox = document.getElementById("outerBox");
  const innerButton = document.getElementById("innerButton");

  outerBox.addEventListener("click", function (clickEvent) {
    console.log("target (where it started):", clickEvent.target.id);
    console.log("currentTarget (who is listening):", clickEvent.currentTarget.id);
    console.log("same element?", clickEvent.target === clickEvent.currentTarget);
  });

  innerButton.click();
}

// ---- OUTPUT ----
// Browser: clicking the inner button runs the listener that sits on the outer box.
// Console: target (where it started): innerButton
//          currentTarget (who is listening): outerBox
//          same element? false

// ---- ANSWER ----
// target is what was clicked; currentTarget is the element the running listener is attached to.
