/* =============================================================
   11-Events / 03-mouse-and-pointer / Q11
   ============================================================= */

// ---- QUESTION ----
// What do screenX and screenY report, and when are they actually useful?

// ---- EXPLANATION ----
// screenX and screenY are the pointer position on the physical monitor, taken
// from the top left of the screen, not of the page. They include the browser
// window position, the tab strip, the address bar and the operating system bar.
// They are useful for measuring how far a pointer travelled between two events,
// because that distance is unaffected by scrolling.
// The trap: never use them to place something on the page. They are usually
// much larger than clientX and clientY and are not page coordinates at all.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const screenBox = document.getElementById("screenBox");

  screenBox.addEventListener("mousemove", function (mouseEvent) {
    console.log("client:", mouseEvent.clientX, mouseEvent.clientY, "screen:", mouseEvent.screenX, mouseEvent.screenY);
  });

  screenBox.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: 40, clientY: 12, screenX: 340, screenY: 212 }));
  screenBox.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: 90, clientY: 12, screenX: 390, screenY: 212 }));

  console.log("horizontal travel on screen:", 390 - 340);
}

// ---- OUTPUT ----
// Browser: moving over the screen box logs both coordinate pairs side by side.
// Console: client: 40 12 screen: 340 212
//          client: 90 12 screen: 390 212
//          horizontal travel on screen: 50

// ---- ANSWER ----
// screenX and screenY are monitor coordinates including the browser chrome, so
// use them for distances, never for positioning page elements.
