/* =============================================================
   10-DOM / 01-dom-introduction / Q15
   ============================================================= */

// ---- QUESTION ----
// Why does selecting an element sometimes return `null` even though the element exists in the HTML?

// ---- EXPLANATION ----
// Because the script ran BEFORE that element. At that moment the element
// hasn't entered the DOM yet, so the selector gives null.
// Fix: put the script at the end of body, or use defer, or put the code
// inside DOMContentLoaded.
// Trap: setting .textContent on null throws a TypeError, and it stops the
// rest of the page's JS too.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const notYetInPageElement = document.getElementById("futureBox");
  console.log("Element that doesn't exist yet:", notYetInPageElement);

  if (notYetInPageElement === null) {
    console.log("If you get null, check first before using it.");
  } else {
    notYetInPageElement.textContent = "Found it";
  }

  const realElement = document.getElementById("outputBox");
  realElement.textContent = "This element exists, so it's safe.";
}

// ---- OUTPUT ----
// Browser: #outputBox's text changes to "This element exists, so it's safe."
// Console: Element that doesn't exist yet: null
//          If you get null, check first before using it.

// ---- ANSWER ----
// If the script runs before the element, the element isn't in the DOM yet -> null; defer or putting it at the end of body fixes this.
