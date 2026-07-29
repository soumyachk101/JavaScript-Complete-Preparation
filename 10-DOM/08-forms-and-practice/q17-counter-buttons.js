/* =============================================================
   10-DOM / 08-forms-and-practice / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you build increment, decrement and reset buttons around one number?

// ---- EXPLANATION ----
// Keep the count in a JavaScript variable — the page is only a view of it.
// Reading the number back out of `span.textContent` every click works, but it
// means parsing a string over and over and it breaks the moment the text
// changes format.
// So: one variable, one `render()` that writes it to the page, and three tiny
// handlers that change the variable and call render.
// That split is the whole idea behind every UI framework you will meet later.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const counterValueElement = document.getElementById("counterValue");
  let currentCount = 0;

  function render() {
    counterValueElement.textContent = String(currentCount);
    console.log("count:", currentCount);
  }

  document.getElementById("incrementButton").addEventListener("click", function () {
    currentCount = currentCount + 1;
    render();
  });
  document.getElementById("decrementButton").addEventListener("click", function () {
    currentCount = currentCount - 1;
    render();
  });
  document.getElementById("resetButton").addEventListener("click", function () {
    currentCount = 0;
    render();
  });

  document.getElementById("incrementButton").click();
  document.getElementById("incrementButton").click();
  document.getElementById("decrementButton").click();
}

// ---- OUTPUT ----
// Browser: the counter next to the buttons ends up showing 1; the three
//          buttons then work as expected.
// Console: count: 1
//          count: 2
//          count: 1

// ---- ANSWER ----
// Hold the state in a variable and re-render the page from it after every change.
