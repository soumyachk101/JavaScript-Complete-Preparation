/* =============================================================
   10-DOM / 02-selecting-elements / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you select a single element by its id using `getElementById`?

// ---- EXPLANATION ----
// document.getElementById("pageTitle") returns a single element, since an
// id should be unique on a page.
// Don't include a "#" inside it - just the id's name.
// This is the fastest selector, and it searches the whole page.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const pageTitleElement = document.getElementById("pageTitle");

  console.log("What we got:", pageTitleElement.tagName);
  console.log("Its text:", pageTitleElement.textContent);

  pageTitleElement.textContent = "getElementById is working";

  const wrongWayElement = document.getElementById("#pageTitle");
  console.log("with a '#' included:", wrongWayElement);
}

// ---- OUTPUT ----
// Browser: the heading changes to "getElementById is working".
// Console: What we got: H1
//          Its text: DOM Practice Page
//          with a '#' included: null

// ---- ANSWER ----
// getElementById("name") returns one element; the name should not include a "#".
