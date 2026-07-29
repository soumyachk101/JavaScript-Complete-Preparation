/* =============================================================
   11-Events / 02-the-event-object / Q06
   ============================================================= */

// ---- QUESTION ----
// What is `this` inside a normal function used as an event handler?

// ---- EXPLANATION ----
// When the browser calls a normal function handler, it sets `this` to the
// element the listener was attached to.
// That makes `this` equal to event.currentTarget for that handler.
// It is convenient, but it depends entirely on how the function is called,
// so it breaks the moment the function is wrapped or passed on elsewhere.
// The trap is treating `this` as a stable reference to the element.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const thisButton = document.getElementById("thisButton");

  thisButton.addEventListener("click", function (clickEvent) {
    console.log("this tag:", this.tagName);
    console.log("this id:", this.id);
    console.log("this is currentTarget:", this === clickEvent.currentTarget);
  });

  thisButton.click();
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; clicking the button logs three lines.
// Console: this tag: BUTTON
//          this id: thisButton
//          this is currentTarget: true

// ---- ANSWER ----
// In a normal function handler `this` is the element the listener was attached to.
