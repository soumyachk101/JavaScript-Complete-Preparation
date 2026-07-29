/* =============================================================
   11-Events / 03-mouse-and-pointer / Q09
   ============================================================= */

// ---- QUESTION ----
// How do pageX and pageY differ from clientX and clientY once the page is
// scrolled?

// ---- EXPLANATION ----
// pageX and pageY are measured from the top left of the whole document, so
// they include the scroll offset. The relation is simple:
// pageY equals clientY plus window.scrollY, and the same for the X axis.
// While the page sits at the top both pairs are equal, which is why the bug
// only shows up after the user scrolls.
// The trap: positioning an absolutely placed element with clientY works at the
// top of the page and then jumps once you scroll down.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const coordinateBox = document.getElementById("coordinateBox");

  coordinateBox.addEventListener("click", function (clickEvent) {
    console.log("scrollY:", window.scrollY, "clientY:", clickEvent.clientY, "pageY:", clickEvent.pageY);
    console.log("pageY equals clientY plus scrollY:", clickEvent.pageY === clickEvent.clientY + window.scrollY);
  });

  const startingScroll = window.scrollY;

  window.scrollTo(0, 0);
  coordinateBox.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 40, clientY: 12 }));

  window.scrollTo(0, 150);
  coordinateBox.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 40, clientY: 12 }));

  window.scrollTo(0, startingScroll);
}

// ---- OUTPUT ----
// Browser: the page jumps down 150 pixels and back while the demo runs.
// Console: scrollY: 0 clientY: 12 pageY: 12
//          pageY equals clientY plus scrollY: true
//          scrollY: 150 clientY: 12 pageY: 162
//          pageY equals clientY plus scrollY: true

// ---- ANSWER ----
// pageX and pageY are document coordinates, equal to the client coordinates
// plus the current scroll offset.
