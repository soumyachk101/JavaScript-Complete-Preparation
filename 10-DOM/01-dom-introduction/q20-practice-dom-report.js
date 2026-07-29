/* =============================================================
   10-DOM / 01-dom-introduction / Q20
   ============================================================= */

// ---- QUESTION ----
// PRACTICE: Print a small report of the page - total elements, number of
// list items, number of buttons, and show it inside #outputBox.

// ---- EXPLANATION ----
// This uses several things together: document, selectors, textContent and
// tree counting.
// The "*" selector catches EVERY element on the page - so you get the total count.
// Trap: the report is set with textContent instead of innerHTML, because
// it's just text - textContent is safer and faster.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const totalElementCount = document.querySelectorAll("*").length;
  const listItemCount = document.querySelectorAll("li").length;
  const buttonCount = document.querySelectorAll("button").length;

  const reportText =
    "Total elements: " + totalElementCount +
    " | list items: " + listItemCount +
    " | buttons: " + buttonCount;

  const outputBoxElement = document.getElementById("outputBox");
  outputBoxElement.textContent = reportText;

  console.log(reportText);
  console.log("Page's root:", document.documentElement.tagName);
}

// ---- OUTPUT ----
// Browser: #outputBox will show -
//          Total elements: 62 | list items: 3 | buttons: 9
// Console: the same line, then "Page's root: HTML"
// (The numbers may vary slightly depending on your index.html.)

// ---- ANSWER ----
// Count with querySelectorAll("*"), and show the report with textContent.
