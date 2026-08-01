/* =============================================================
   11-Events / 08-practice-widgets / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you build a counter widget with increment, decrement, and reset
// buttons?

// ---- EXPLANATION ----
// Keep the count in a plain JavaScript variable, not in the DOM text itself -
// the DOM is only where the value gets displayed after each change.
// Each button gets its own listener that updates the variable and then writes
// it into the display element in one place, so the update logic is not
// duplicated across three handlers.
// The trap is reading the current value back out of textContent and parsing
// it - that works, but keeping a real variable as the source of truth avoids
// a round trip through string parsing.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const counterValue = document.getElementById("counterValue");
  const incrementButton = document.getElementById("incrementButton");
  const decrementButton = document.getElementById("decrementButton");
  const resetButton = document.getElementById("resetButton");
  let count = 0;

  function render() {
    counterValue.textContent = String(count);
    console.log("count is now", count);
  }

  incrementButton.addEventListener("click", function () {
    count = count + 1;
    render();
  });

  decrementButton.addEventListener("click", function () {
    count = count - 1;
    render();
  });

  resetButton.addEventListener("click", function () {
    count = 0;
    render();
  });

  incrementButton.click();
  incrementButton.click();
  decrementButton.click();
  resetButton.click();
}

// ---- OUTPUT ----
// Browser: the number on screen goes 1, 2, 1, 0 as the buttons are clicked.
// Console: count is now 1
//          count is now 2
//          count is now 1
//          count is now 0

// ---- ANSWER ----
// Keep the count in a variable, update it in each handler, then render it into
// the DOM from one shared render function.
