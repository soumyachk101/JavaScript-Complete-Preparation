/* =============================================================
   11-Events / 01-listener-basics / Q18
   ============================================================= */

// ---- QUESTION ----
// How can you check whether a listener really fired, and how many times?

// ---- EXPLANATION ----
// Keep a counter variable outside the handler and increase it inside.
// Because the handler closes over that variable, the count survives between
// clicks and gives you hard evidence instead of a guess.
// Showing the number on the page as well makes double registration obvious:
// if one click adds two, the listener was attached twice.
// Counters are the fastest way to debug "my handler runs too often".

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const counterButton = document.getElementById("counterButton");
  const counterValue = document.getElementById("counterValue");

  let clickCount = 0;

  counterButton.addEventListener("click", function () {
    clickCount = clickCount + 1;
    counterValue.textContent = String(clickCount);
    console.log("handler fired, total runs:", clickCount);
  });

  counterButton.click();
  counterButton.click();
  counterButton.click();

  console.log("page now shows:", counterValue.textContent);
}

// ---- OUTPUT ----
// Browser: the counter next to the button climbs by one on every click.
// Console: handler fired, total runs: 1
//          handler fired, total runs: 2
//          handler fired, total runs: 3
//          page now shows: 3

// ---- ANSWER ----
// A counter variable outside the handler proves the listener fired and
// exposes accidental double registration.
