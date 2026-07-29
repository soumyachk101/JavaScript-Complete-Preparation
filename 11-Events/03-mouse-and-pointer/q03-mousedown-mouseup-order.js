/* =============================================================
   11-Events / 03-mouse-and-pointer / Q03
   ============================================================= */

// ---- QUESTION ----
// In what order do "mousedown", "mouseup" and "click" fire on one press?

// ---- EXPLANATION ----
// One press of the primary button produces three events in a fixed order:
// mousedown -> mouseup -> click. The click is a summary event the browser
// only sends after the press and the release landed on the same element.
// The trap: if you press inside the element, drag out, and release somewhere
// else, you get mousedown and mouseup but NO click. That is why drag style
// interactions listen to mousedown and mouseup, not click.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const pressPad = document.getElementById("pressPad");

  ["mousedown", "mouseup", "click"].forEach(function (eventName) {
    pressPad.addEventListener(eventName, function (mouseEvent) {
      console.log("fired:", mouseEvent.type);
    });
  });

  // A full press and release on the same element, in the real browser order.
  pressPad.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, clientX: 40, clientY: 12 }));
  pressPad.dispatchEvent(new MouseEvent("mouseup", { bubbles: true, clientX: 40, clientY: 12 }));
  pressPad.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 40, clientY: 12 }));
}

// ---- OUTPUT ----
// Browser: pressing the press pad with the mouse logs the same three lines.
// Console: fired: mousedown
//          fired: mouseup
//          fired: click

// ---- ANSWER ----
// The order is always mousedown -> mouseup -> click, and click is skipped when
// the release happens on a different element.
