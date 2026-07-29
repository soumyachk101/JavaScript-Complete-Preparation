/* =============================================================
   11-Events / 03-mouse-and-pointer / Q18
   ============================================================= */

// ---- QUESTION ----
// What is event.pointerId, and why does "pointermove" need it?

// ---- EXPLANATION ----
// pointerId is a number the browser assigns to each active pointer. A mouse
// keeps one id for its whole life, while every finger in a multi touch gesture
// gets its own id.
// Because all of those fingers deliver pointermove to the same element, the id
// is how you keep their paths apart, usually by storing positions in a Map
// keyed by pointerId.
// The trap: tracking a single "lastX" variable. With two fingers down the two
// streams overwrite each other and the drag jumps between them.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  if (typeof PointerEvent === "undefined") {
    console.log("This browser has no PointerEvent constructor, skipping the demo.");
  } else {
    const moveSurface = document.getElementById("moveSurface");
    const lastPositionByPointer = new Map();

    moveSurface.addEventListener("pointermove", function (pointerEvent) {
      lastPositionByPointer.set(pointerEvent.pointerId, pointerEvent.clientX);
      console.log("pointer", pointerEvent.pointerId, "moved to x", pointerEvent.clientX);
    });

    // Two pointers moving at the same time, interleaved as the browser sends them.
    moveSurface.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, pointerId: 1, clientX: 40, clientY: 12 }));
    moveSurface.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, pointerId: 2, clientX: 90, clientY: 30 }));
    moveSurface.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, pointerId: 1, clientX: 55, clientY: 14 }));

    console.log("tracked pointers:", lastPositionByPointer.size);
  }
}

// ---- OUTPUT ----
// Browser: dragging two fingers across the move surface logs two id streams.
// Console: pointer 1 moved to x 40
//          pointer 2 moved to x 90
//          pointer 1 moved to x 55
//          tracked pointers: 2

// ---- ANSWER ----
// pointerId identifies each simultaneous pointer, so keep per pointer state in
// a Map keyed by that id instead of in one shared variable.
