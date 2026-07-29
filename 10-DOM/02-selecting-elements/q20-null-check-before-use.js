/* =============================================================
   10-DOM / 02-selecting-elements / Q20
   ============================================================= */

// ---- QUESTION ----
// What are the safe patterns for using an element that may not exist?

// ---- EXPLANATION ----
// Three common patterns:
// 1) if (el) { ... }  -> the clearest one.
// 2) if (!el) return; -> early exit, less nesting.
// 3) el?.classList.add("x") -> one line, but silently does nothing.
// Trap: pattern 3 can hide a bug - it doesn't error even if the element doesn't exist.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  function highlightIfPresent(selectorText) {
    const targetElement = document.querySelector(selectorText);
    if (!targetElement) {
      console.log("Not found, skipping:", selectorText);
      return;
    }
    targetElement.classList.add("active");
    console.log("Highlighted:", selectorText);
  }

  highlightIfPresent("#outputBox");
  highlightIfPresent("#doesNotExist");

  document.querySelector("#alsoMissing")?.classList.add("active");
  console.log("No error with optional chaining, but nothing happened either.");
}

// ---- OUTPUT ----
// Browser: #outputBox's background turns yellow (the .active class).
// Console: Highlighted: #outputBox
//          Not found, skipping: #doesNotExist
//          No error with optional chaining, but nothing happened either.

// ---- ANSWER ----
// if-guard / early return / "?." are all safe, but "?." can hide a bug.
