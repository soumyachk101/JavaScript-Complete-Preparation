/* =============================================================
   10-DOM / 01-dom-introduction / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the DOM, and how is it different from the HTML file you wrote?

// ---- EXPLANATION ----
// An HTML file is just text. The browser reads that text and builds a live
// object tree -> that's the DOM (Document Object Model).
// JavaScript talks to this tree, not to the HTML file.
// Trap: changing something with JS doesn't change the HTML file, only the
// DOM in memory. Refreshing the page brings everything back to how it was.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const pageTitleElement = document.getElementById("pageTitle");
  console.log("Text read from the DOM:", pageTitleElement.textContent);

  pageTitleElement.textContent = "Title changed via the DOM";
  console.log("After the change:", pageTitleElement.textContent);
  console.log("The HTML file is still the same - check by refreshing.");
}

// ---- OUTPUT ----
// Browser: the page's big heading changes from "DOM Practice Page" to
//          "Title changed via the DOM".
// Console: Text read from the DOM: DOM Practice Page
//          After the change: Title changed via the DOM
//          The HTML file is still the same - check by refreshing.

// ---- ANSWER ----
// The DOM is the live object version of HTML that the browser builds in memory;
// JS changes that, not your .html file.
