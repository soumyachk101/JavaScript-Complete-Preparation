/* =============================================================
   11-Events / 03-mouse-and-pointer / Q16
   ============================================================= */

// ---- QUESTION ----
// What are "pointerdown" and "pointerup", and why prefer them over mousedown
// and mouseup?

// ---- EXPLANATION ----
// Pointer events are one unified model for mouse, pen and touch input. A
// pointerdown fires for a mouse press, a finger touch or a pen tip, so you
// write the handler once instead of writing mouse and touch versions.
// For backwards compatibility the browser still sends the matching mouse
// events afterwards, in the order pointerdown -> mousedown -> pointerup ->
// mouseup -> click.
// The trap: adding both pointerdown and mousedown handlers for the same job
// makes it run twice on a mouse. Pick one family.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  if (typeof PointerEvent === "undefined") {
    console.log("This browser has no PointerEvent constructor, skipping the demo.");
  } else {
    const pressPad = document.getElementById("pressPad");

    pressPad.addEventListener("pointerdown", function (pointerEvent) {
      console.log("pointerdown, isPrimary:", pointerEvent.isPrimary);
    });

    pressPad.addEventListener("pointerup", function (pointerEvent) {
      console.log("pointerup, isPrimary:", pointerEvent.isPrimary);
    });

    pressPad.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, isPrimary: true, clientX: 40, clientY: 12 }));
    pressPad.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, isPrimary: true, clientX: 40, clientY: 12 }));
  }
}

// ---- OUTPUT ----
// Browser: pressing the press pad with a mouse, pen or finger logs both lines.
// Console: pointerdown, isPrimary: true
//          pointerup, isPrimary: true

// ---- ANSWER ----
// pointerdown and pointerup are the input independent versions of mousedown
// and mouseup, so one handler covers mouse, pen and touch.
