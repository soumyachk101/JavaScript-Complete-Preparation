/* =============================================================
   11-Events / 07-advanced-listeners / Q18
   ============================================================= */

// ---- QUESTION ----
// In what order do multiple listeners on the same element for the same event
// run?

// ---- EXPLANATION ----
// Listeners run in the order they were registered with addEventListener,
// regardless of where the function was defined in the source file. The first
// one added is the first one to run, the second is next, and so on.
// This is true for the bubble phase; capture-phase listeners on the same
// element also run in registration order among themselves, but before any
// bubble-phase listener on that element.
// The trap is assuming listener order matches DOM structure or code layout
// elsewhere in the file - it only depends on the order addEventListener calls
// executed.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const orderButton = document.getElementById("orderButton");

  orderButton.addEventListener("click", function () {
    console.log("registered first, runs first");
  });

  orderButton.addEventListener("click", function () {
    console.log("registered second, runs second");
  });

  orderButton.addEventListener("click", function () {
    console.log("registered third, runs third");
  });

  orderButton.click();
}

// ---- OUTPUT ----
// Browser: clicking the button logs the three lines in registration order every time.
// Console: registered first, runs first
//          registered second, runs second
//          registered third, runs third

// ---- ANSWER ----
// Same-element, same-phase listeners always run in the order they were
// registered, not in any order related to code layout.
