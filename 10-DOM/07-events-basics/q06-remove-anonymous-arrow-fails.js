/* =============================================================
   10-DOM / 07-events-basics / Q06
   ============================================================= */

// ---- QUESTION ----
// Why does removing an inline arrow function listener silently do nothing?

// ---- EXPLANATION ----
// Two arrow functions that look identical are still two different objects.
// The one you pass to removeEventListener was never registered, so the
// browser finds no match - and it does not warn you, it just returns.
// The listener stays alive and keeps firing, which is a classic memory-leak
// and double-firing bug.
// Fix: store the handler in a named function or variable first.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const removeMeButton = document.getElementById("removeMeButton");

  removeMeButton.addEventListener("click", () => console.log("Still here."));
  removeMeButton.removeEventListener("click", () => console.log("Still here."));

  console.log("Two identical arrows are equal?", (() => 1).toString() === (() => 1).toString());
  console.log("But the same object?", (() => 1) === (() => 1));

  removeMeButton.click();
}

// ---- OUTPUT ----
// Browser: the "Remove me" button still logs on every click despite the removal.
// Console: Two identical arrows are equal? true
//          But the same object? false
//          Still here.

// ---- ANSWER ----
// Identical-looking arrows are different objects, so the removal matches nothing and fails silently.
