/* =============================================================
   11-Events / 02-the-event-object / Q18
   ============================================================= */

// ---- QUESTION ----
// What does event.detail hold on a click event?

// ---- EXPLANATION ----
// On a mouse click, detail is the click count in the current rapid sequence:
// 1 for a single click, 2 for the second click of a double click, and so on.
// That lets one click handler react differently to a double click without
// listening for the dblclick event.
// Clicks fired by element.click() report 0, because no click sequence exists.
// The trap is assuming detail is always 1, which is false for scripted clicks
// and for the second and third click of a fast sequence.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const detailButton = document.getElementById("detailButton");

  detailButton.addEventListener("click", function (clickEvent) {
    console.log("detail:", clickEvent.detail);
    if (clickEvent.detail === 2) {
      console.log("that was a double click");
    }
  });

  detailButton.dispatchEvent(new MouseEvent("click", { detail: 1 }));
  detailButton.dispatchEvent(new MouseEvent("click", { detail: 2 }));
  detailButton.click();
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; double clicking the button logs detail 2.
// Console: detail: 1
//          detail: 2
//          that was a double click
//          detail: 0

// ---- ANSWER ----
// On clicks, event.detail is the click count, so detail === 2 means a double click.
