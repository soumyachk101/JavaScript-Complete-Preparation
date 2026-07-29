/* =============================================================
   11-Events / 03-mouse-and-pointer / Q01
   ============================================================= */

// ---- QUESTION ----
// What does the "click" event give you, and what is inside the MouseEvent
// object that the handler receives?

// ---- EXPLANATION ----
// A "click" fires after the primary button is pressed and released on the
// same element. The handler gets a MouseEvent, not a plain Event, so it also
// carries coordinates, the button used, and the element that was hit.
// The common trap: "click" is not mouse only. Keyboard activation of a button
// and a call to element.click() also produce a real "click" event, so never
// assume a physical pointer moved just because you saw a click.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const clickTarget = document.getElementById("clickTarget");

  clickTarget.addEventListener("click", function (clickEvent) {
    console.log("event type:", clickEvent.type);
    console.log("target id:", clickEvent.target.id);
    console.log("is a MouseEvent:", clickEvent instanceof MouseEvent);
    console.log("clientX:", clickEvent.clientX, "clientY:", clickEvent.clientY);
  });

  // A real mouse cannot be used here, so send a synthetic click instead.
  clickTarget.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 40, clientY: 12 }));
}

// ---- OUTPUT ----
// Browser: the Click me button looks unchanged; clicking it logs the same lines.
// Console: event type: click
//          target id: clickTarget
//          is a MouseEvent: true
//          clientX: 40 clientY: 12

// ---- ANSWER ----
// "click" hands you a MouseEvent carrying the target plus pointer coordinates,
// and it can be produced by a mouse, the keyboard, or element.click().
