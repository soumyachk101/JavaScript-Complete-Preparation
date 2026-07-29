/* =============================================================
   11-Events / 03-mouse-and-pointer / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you find out which mouse buttons are being held down during a
// "mousemove"?

// ---- EXPLANATION ----
// event.buttons is a bitmask of every button currently pressed, not just the
// one that changed. Bit 1 is the left button, bit 2 the right button, bit 4
// the middle button, so a value of 3 means left and right together.
// Test one bit with the bitwise AND operator: (buttons & 1) !== 0.
// The trap: reading event.button during mousemove. It stays 0 there, so a drag
// check written with button never notices that nothing is pressed. buttons is
// 0 when the pointer is simply hovering.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const moveSurface = document.getElementById("moveSurface");

  moveSurface.addEventListener("mousemove", function (mouseEvent) {
    const leftIsHeld = (mouseEvent.buttons & 1) !== 0;
    const rightIsHeld = (mouseEvent.buttons & 2) !== 0;
    const middleIsHeld = (mouseEvent.buttons & 4) !== 0;
    console.log("buttons:", mouseEvent.buttons, "left:", leftIsHeld, "right:", rightIsHeld, "middle:", middleIsHeld);
  });

  [0, 1, 2, 3].forEach(function (buttonsMask) {
    moveSurface.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, buttons: buttonsMask, clientX: 40, clientY: 12 }));
  });
}

// ---- OUTPUT ----
// Browser: dragging over the move surface with a button held logs buttons: 1.
// Console: buttons: 0 left: false right: false middle: false
//          buttons: 1 left: true right: false middle: false
//          buttons: 2 left: false right: true middle: false
//          buttons: 3 left: true right: true middle: false

// ---- ANSWER ----
// event.buttons is a bitmask of all held buttons (1 left, 2 right, 4 middle),
// and it is the correct property to read during mousemove.
