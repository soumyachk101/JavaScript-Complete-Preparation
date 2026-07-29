/* =============================================================
   11-Events / 03-mouse-and-pointer / Q02
   ============================================================= */

// ---- QUESTION ----
// How does "dblclick" relate to "click", and what does event.detail count?

// ---- EXPLANATION ----
// event.detail holds the running click count for the current click streak.
// The first click has detail 1, a fast second click has detail 2, and so on.
// "dblclick" is an extra event fired after the second click, it does not
// replace the two click events that already ran.
// The trap: students attach both "click" and "dblclick" and are surprised the
// click handler ran twice before dblclick. Use event.detail if you need to
// tell a single click apart from the first half of a double click.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const doubleClickBox = document.getElementById("doubleClickBox");

  doubleClickBox.addEventListener("click", function (clickEvent) {
    console.log("click, detail:", clickEvent.detail);
  });

  doubleClickBox.addEventListener("dblclick", function (doubleClickEvent) {
    console.log("dblclick, detail:", doubleClickEvent.detail);
  });

  // Replay the exact sequence a real fast double click produces.
  doubleClickBox.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 1, clientX: 40, clientY: 12 }));
  doubleClickBox.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 2, clientX: 40, clientY: 12 }));
  doubleClickBox.dispatchEvent(new MouseEvent("dblclick", { bubbles: true, detail: 2, clientX: 40, clientY: 12 }));
}

// ---- OUTPUT ----
// Browser: double clicking the double click box logs the same three lines.
// Console: click, detail: 1
//          click, detail: 2
//          dblclick, detail: 2

// ---- ANSWER ----
// event.detail counts clicks in the current streak, and "dblclick" fires after
// two click events rather than instead of them.
