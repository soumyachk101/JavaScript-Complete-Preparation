/* =============================================================
   11-Events / 03-mouse-and-pointer / Q19
   ============================================================= */

// ---- QUESTION ----
// What does setPointerCapture do, and why does a drag need it?

// ---- EXPLANATION ----
// setPointerCapture(pointerId) tells the browser to keep sending every later
// event for that pointer to one element, even when the pointer moves far
// outside it. That is exactly what a slider or a drag handle wants.
// Without it the pointermove events stop reaching the handle as soon as the
// pointer leaves it, and the drag freezes half way.
// The trap: forgetting releasePointerCapture on pointerup. In practice you can
// rely on the browser releasing it automatically, but calling it keeps the
// state honest. Capture also needs a real active pointer, so calling it with a
// made up id throws.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  if (typeof PointerEvent === "undefined") {
    console.log("This browser has no PointerEvent constructor, skipping the demo.");
  } else {
    const dragHandle = document.getElementById("dragHandle");
    let isDragging = false;

    dragHandle.addEventListener("pointerdown", function (pointerEvent) {
      isDragging = true;
      try {
        dragHandle.setPointerCapture(pointerEvent.pointerId);
        console.log("captured pointer:", pointerEvent.pointerId);
      } catch (captureError) {
        console.log("capture needs a real active pointer:", captureError.name);
      }
    });

    dragHandle.addEventListener("pointermove", function (pointerEvent) {
      if (isDragging) {
        console.log("dragging to x", pointerEvent.clientX);
      }
    });

    dragHandle.addEventListener("pointerup", function (pointerEvent) {
      isDragging = false;
      if (dragHandle.hasPointerCapture(pointerEvent.pointerId)) {
        dragHandle.releasePointerCapture(pointerEvent.pointerId);
      }
      console.log("drag finished");
    });

    dragHandle.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, pointerId: 1, clientX: 40, clientY: 12 }));
    dragHandle.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, pointerId: 1, clientX: 260, clientY: 12 }));
    dragHandle.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, pointerId: 1, clientX: 260, clientY: 12 }));
  }
}

// ---- OUTPUT ----
// Browser: dragging the handle keeps logging even outside the handle box.
// Console: capture needs a real active pointer: NotFoundError
//          dragging to x 260
//          drag finished
// Note: with a real mouse the first line is "captured pointer: 1" instead,
// because a genuine pointer is active at that moment.

// ---- ANSWER ----
// setPointerCapture pins all further events for one pointerId to one element,
// which is what keeps a drag alive after the pointer leaves that element.
