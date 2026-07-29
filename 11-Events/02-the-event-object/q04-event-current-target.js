/* =============================================================
   11-Events / 02-the-event-object / Q04
   ============================================================= */

// ---- QUESTION ----
// What does event.currentTarget point at while a handler is running?

// ---- EXPLANATION ----
// event.currentTarget is the element whose listener is executing right now.
// It is always the element you passed addEventListener to, never a child.
// While the event travels through the tree, currentTarget changes for each
// listener it visits, but inside one handler it is fixed.
// The trap is reading currentTarget after the handler finished, for example
// inside a setTimeout, because by then the browser has reset it to null.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const cardBox = document.getElementById("cardBox");
  const cardButton = document.getElementById("cardButton");

  cardBox.addEventListener("click", function (clickEvent) {
    console.log("currentTarget id:", clickEvent.currentTarget.id);
    console.log("currentTarget is cardBox:", clickEvent.currentTarget === cardBox);
    console.log("target id:", clickEvent.target.id);
  });

  cardButton.click();
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; clicking the card button logs three lines.
// Console: currentTarget id: cardBox
//          currentTarget is cardBox: true
//          target id: cardButton

// ---- ANSWER ----
// event.currentTarget is the element that owns the listener currently running.
