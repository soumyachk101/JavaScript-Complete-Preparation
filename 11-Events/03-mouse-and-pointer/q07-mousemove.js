/* =============================================================
   11-Events / 03-mouse-and-pointer / Q07
   ============================================================= */

// ---- QUESTION ----
// How does the "mousemove" event report pointer movement across an element?

// ---- EXPLANATION ----
// mousemove fires repeatedly while the pointer travels over an element, and
// each event carries the position at that instant. The browser does not send
// one event per pixel, it samples the movement, so positions can jump.
// The trap: mousemove can fire hundreds of times per second, so doing heavy
// work or layout reads inside the handler makes the page feel sticky. Keep the
// handler tiny and store the value, then use it later.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const moveSurface = document.getElementById("moveSurface");
  let moveCount = 0;

  moveSurface.addEventListener("mousemove", function (mouseEvent) {
    moveCount = moveCount + 1;
    console.log("move", moveCount, "at", mouseEvent.clientX, mouseEvent.clientY);
  });

  // Three sampled positions along one imaginary drag across the surface.
  moveSurface.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: 40, clientY: 12 }));
  moveSurface.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: 70, clientY: 20 }));
  moveSurface.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: 110, clientY: 34 }));

  console.log("total moves seen:", moveCount);
}

// ---- OUTPUT ----
// Browser: sweeping the mouse over the move surface floods the console with lines.
// Console: move 1 at 40 12
//          move 2 at 70 20
//          move 3 at 110 34
//          total moves seen: 3

// ---- ANSWER ----
// mousemove fires many times as the pointer travels, each time reporting the
// current position, so the handler must stay cheap.
