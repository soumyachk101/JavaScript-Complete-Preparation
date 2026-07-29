/* =============================================================
   11-Events / 03-mouse-and-pointer / Q08
   ============================================================= */

// ---- QUESTION ----
// What do clientX and clientY measure on a mouse event?

// ---- EXPLANATION ----
// clientX and clientY are the pointer position inside the visible viewport,
// measured from the top left corner of the window content area. They ignore
// how far the document is scrolled, so the top left of the screen is always
// 0, 0 no matter where you are in a long page.
// The trap: people use clientY to position an absolutely placed tooltip inside
// a scrolled document and the tooltip drifts. For document space you want
// pageX and pageY, for fixed position elements clientX and clientY are right.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const coordinateBox = document.getElementById("coordinateBox");

  coordinateBox.addEventListener("click", function (clickEvent) {
    console.log("clientX:", clickEvent.clientX, "clientY:", clickEvent.clientY);
    console.log("viewport width:", document.documentElement.clientWidth);
    console.log("inside viewport:", clickEvent.clientX >= 0 && clickEvent.clientX <= document.documentElement.clientWidth);
  });

  coordinateBox.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 40, clientY: 12 }));
}

// ---- OUTPUT ----
// Browser: clicking the coordinate box logs the live viewport position.
// Console: clientX: 40 clientY: 12
//          viewport width: <the current window content width, for example 1200>
//          inside viewport: true

// ---- ANSWER ----
// clientX and clientY give the pointer position relative to the visible
// viewport and never include the scroll offset.
