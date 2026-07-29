/* =============================================================
   11-Events / 03-mouse-and-pointer / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you tell whether a pointer event came from a mouse, a pen or a
// finger?

// ---- EXPLANATION ----
// event.pointerType is a string, normally "mouse", "pen" or "touch". It lets
// one handler adapt, for example by using a larger hit area for touch or by
// reading pressure only for a pen.
// The spec allows other values, so treat unknown strings gracefully instead of
// assuming only those three.
// The trap: branching on pointerType to decide whether hover is possible.
// Feature detection with a CSS media query such as (hover: hover) describes the
// device far better than one event does.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  if (typeof PointerEvent === "undefined") {
    console.log("This browser has no PointerEvent constructor, skipping the demo.");
  } else {
    const pressPad = document.getElementById("pressPad");

    pressPad.addEventListener("pointerdown", function (pointerEvent) {
      if (pointerEvent.pointerType === "pen") {
        console.log("pen input, pressure:", pointerEvent.pressure);
      } else if (pointerEvent.pointerType === "touch") {
        console.log("touch input, use a bigger hit area");
      } else {
        console.log("mouse or unknown input:", pointerEvent.pointerType);
      }
    });

    ["mouse", "pen", "touch"].forEach(function (inputKind) {
      pressPad.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, pointerType: inputKind, pressure: 0.5, clientX: 40, clientY: 12 }));
    });
  }
}

// ---- OUTPUT ----
// Browser: the same press pad reports a different input kind per device.
// Console: mouse or unknown input: mouse
//          pen input, pressure: 0.5
//          touch input, use a bigger hit area

// ---- ANSWER ----
// event.pointerType names the hardware ("mouse", "pen" or "touch") so one
// handler can adapt its behaviour to the device.
