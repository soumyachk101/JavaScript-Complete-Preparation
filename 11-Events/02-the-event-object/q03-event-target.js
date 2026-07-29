/* =============================================================
   11-Events / 02-the-event-object / Q03
   ============================================================= */

// ---- QUESTION ----
// What does event.target tell you when a click happens inside a list?

// ---- EXPLANATION ----
// event.target is the deepest element the event actually started on.
// The event then bubbles upward, but target keeps pointing at that origin
// element no matter how many parents the event passes through.
// This is what makes event delegation possible: one listener on the list can
// still tell you exactly which item was hit.
// The trap is assuming target is the element you attached the listener to.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskList = document.getElementById("taskList");
  const firstTask = document.getElementById("taskOne");

  taskList.addEventListener("click", function (clickEvent) {
    console.log("listener sits on:", taskList.tagName);
    console.log("target tag:", clickEvent.target.tagName);
    console.log("target text:", clickEvent.target.textContent);
  });

  firstTask.click();
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; clicking a task item logs three lines.
// Console: listener sits on: UL
//          target tag: LI
//          target text: Write the notes

// ---- ANSWER ----
// event.target is where the event began, not where the listener is attached.
