/* =============================================================
   11-Events / 02-the-event-object / Q05
   ============================================================= */

// ---- QUESTION ----
// If a button holds a span and the click lands on the span, what do target and
// currentTarget report?

// ---- EXPLANATION ----
// The listener is on the button, but the pixel the user hit belongs to the span.
// So target is the SPAN and currentTarget is the BUTTON.
// This bites people who read event.target.id on a button that wraps an icon or
// a label element, because the inner element has no id and the check fails.
// When you want the element you attached to, read currentTarget.
// When you want the exact thing that was hit, read target.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const labelButton = document.getElementById("labelButton");
  const buttonLabel = labelButton.querySelector(".button-label");

  labelButton.addEventListener("click", function (clickEvent) {
    console.log("target:", clickEvent.target.tagName, clickEvent.target.className);
    console.log("currentTarget:", clickEvent.currentTarget.tagName, clickEvent.currentTarget.id);
    console.log("target id is empty:", clickEvent.target.id === "");
  });

  buttonLabel.click();
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; clicking the label logs three lines.
// Console: target: SPAN button-label
//          currentTarget: BUTTON labelButton
//          target id is empty: true

// ---- ANSWER ----
// A nested span becomes the target while the button stays the currentTarget.
