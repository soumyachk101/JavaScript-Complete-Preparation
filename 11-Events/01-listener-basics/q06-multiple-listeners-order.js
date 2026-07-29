/* =============================================================
   11-Events / 01-listener-basics / Q06
   ============================================================= */

// ---- QUESTION ----
// If one element has several listeners for the same event, in what order do
// they run?

// ---- EXPLANATION ----
// Listeners for the same element and the same event type run in the order
// they were added, first registered first called.
// They all run for a single click; nothing stops after the first one.
// event.stopPropagation() does not change this, because that only stops the
// event from travelling to other elements. Only stopImmediatePropagation()
// blocks the remaining listeners on the same element.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const actionButton = document.getElementById("actionButton");

  actionButton.addEventListener("click", function () {
    console.log("listener 1 (registered first)");
  });

  actionButton.addEventListener("click", function () {
    console.log("listener 2 (registered second)");
  });

  actionButton.addEventListener("click", function () {
    console.log("listener 3 (registered third)");
  });

  actionButton.click();
}

// ---- OUTPUT ----
// Browser: one click on Action produces three console lines.
// Console: listener 1 (registered first)
//          listener 2 (registered second)
//          listener 3 (registered third)

// ---- ANSWER ----
// All listeners on the same element and event run, in registration order.
