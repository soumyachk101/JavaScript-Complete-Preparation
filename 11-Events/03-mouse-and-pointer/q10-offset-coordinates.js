/* =============================================================
   11-Events / 03-mouse-and-pointer / Q10
   ============================================================= */

// ---- QUESTION ----
// What do offsetX and offsetY measure, and what are they relative to?

// ---- EXPLANATION ----
// offsetX and offsetY are the pointer position measured from the top left of
// the padding box of event.target, not of the element holding the listener.
// They are exactly clientX minus the target rectangle left edge.
// The trap: with event delegation, event.target changes as the pointer moves
// over children, so offsetX suddenly restarts from that child corner. If you
// need coordinates inside one fixed box, compute them yourself from
// currentTarget.getBoundingClientRect().

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const offsetBox = document.getElementById("offsetBox");

  offsetBox.addEventListener("click", function (clickEvent) {
    const boxRectangle = clickEvent.currentTarget.getBoundingClientRect();
    const manualX = Math.round(clickEvent.clientX - boxRectangle.left);

    console.log("target id:", clickEvent.target.id);
    console.log("clientX:", clickEvent.clientX, "offsetX:", Math.round(clickEvent.offsetX));
    console.log("computed from the rectangle:", manualX);
  });

  offsetBox.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 40, clientY: 12 }));
}

// ---- OUTPUT ----
// Browser: clicking anywhere in the offset box logs the position inside that box.
// Console: target id: offsetBox
//          clientX: 40 offsetX: <40 minus the box left edge, for example 16>
//          computed from the rectangle: <the same number>

// ---- ANSWER ----
// offsetX and offsetY are relative to event.target's own padding box, which is
// why they shift when the target is a child element.
