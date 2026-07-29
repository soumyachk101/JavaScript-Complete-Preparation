/* =============================================================
   10-DOM / 07-events-basics / Q26
   ============================================================= */

// ---- QUESTION ----
// Practice: wire a small counter widget using delegation and preventDefault.

// ---- EXPLANATION ----
// This pulls the folder together: ONE delegated listener on the widget serves
// every button, closest() finds the button no matter what was clicked, and a
// data attribute carries the step so no if-chain is needed.
// The reset control is a link, so preventDefault stops it navigating.
// Notice there is still exactly one listener even though there are four controls.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const counterWidget = document.getElementById("counterWidget");
  const counterValueElement = document.getElementById("counterValue");
  let currentCount = 0;

  counterWidget.addEventListener("click", function (clickEvent) {
    const clickedControl = clickEvent.target.closest("[data-step], #resetLink");
    if (clickedControl === null) return;

    if (clickedControl.id === "resetLink") {
      clickEvent.preventDefault();
      currentCount = 0;
    } else {
      currentCount = currentCount + Number(clickedControl.dataset.step);
    }

    counterValueElement.textContent = String(currentCount);
    console.log("count is now:", currentCount);
  });

  counterWidget.querySelector('[data-step="1"]').click();
  counterWidget.querySelector('[data-step="-1"]').click();
  document.getElementById("resetLink").click();
}

// ---- OUTPUT ----
// Browser: the counter number goes 1, then 0, and the Reset link sets it to 0 without navigating.
// Console: count is now: 1
//          count is now: 0
//          count is now: 0

// ---- ANSWER ----
// One delegated listener plus closest(), data attributes and preventDefault is enough to run a whole widget.
