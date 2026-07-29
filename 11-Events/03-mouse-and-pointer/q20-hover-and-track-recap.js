/* =============================================================
   11-Events / 03-mouse-and-pointer / Q20
   ============================================================= */

// ---- QUESTION ----
// How do several mouse events combine into one small hover and track box that
// reports the pointer position while it is inside?

// ---- EXPLANATION ----
// mouseenter marks the pointer arriving, mousemove reports positions while it
// stays, and mouseleave marks it going. Because mouseenter and mouseleave do
// not bubble, each of them fires exactly once per visit, which makes them the
// natural place to switch tracking on and off.
// Coordinates are read relative to the box using getBoundingClientRect, so the
// numbers stay correct wherever the box sits on the page.
// The trap: leaving the mousemove listener attached after mouseleave, so the
// readout keeps updating from events fired elsewhere.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const trackBox = document.getElementById("trackBox");
  const trackReadout = document.getElementById("trackReadout");
  let isPointerInside = false;

  trackBox.addEventListener("mouseenter", function () {
    isPointerInside = true;
    trackReadout.textContent = "tracking";
    console.log("entered the box");
  });

  trackBox.addEventListener("mousemove", function (mouseEvent) {
    if (!isPointerInside) {
      return;
    }
    const boxRectangle = trackBox.getBoundingClientRect();
    const insideX = Math.round(mouseEvent.clientX - boxRectangle.left);
    const insideY = Math.round(mouseEvent.clientY - boxRectangle.top);
    trackReadout.textContent = insideX + ", " + insideY;
    console.log("inside the box at:", insideX, insideY);
  });

  trackBox.addEventListener("mouseleave", function () {
    isPointerInside = false;
    trackReadout.textContent = "idle";
    console.log("left the box");
  });

  const boxRectangleNow = trackBox.getBoundingClientRect();
  const sampleX = Math.round(boxRectangleNow.left) + 30;
  const sampleY = Math.round(boxRectangleNow.top) + 10;

  trackBox.dispatchEvent(new MouseEvent("mouseenter", { bubbles: false, clientX: sampleX, clientY: sampleY }));
  trackBox.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: sampleX, clientY: sampleY }));
  trackBox.dispatchEvent(new MouseEvent("mouseleave", { bubbles: false, clientX: 0, clientY: 0 }));
  trackBox.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: sampleX, clientY: sampleY }));

  console.log("final readout:", trackReadout.textContent);
}

// ---- OUTPUT ----
// Browser: the track readout shows the live position while the pointer is over
//          the track box, and goes back to "idle" when it leaves.
// Console: entered the box
//          inside the box at: 30 10
//          left the box
//          final readout: idle

// ---- ANSWER ----
// mouseenter, mousemove and mouseleave together give a clean hover tracker:
// enter starts it, move updates it, leave stops it.
