/* =============================================================
   10-DOM / 01-dom-introduction / Q10
   ============================================================= */

// ---- QUESTION ----
// Why is a <script> tag usually placed at the end of <body>?

// ---- EXPLANATION ----
// The browser reads HTML from top to bottom. If the script is above,
// elements below it haven't entered the DOM yet -> selecting them gives null.
// Placing it at the end means every element is ready, and the user also
// sees the page sooner.
// Trap: setting a property on null gives "Cannot set properties of null".

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const pageTitleElement = document.getElementById("pageTitle");
  console.log("Script is at the end of body, so was the element found?", pageTitleElement !== null);

  const missingElement = document.getElementById("elementThatDoesNotExistYet");
  console.log("What do we get if it doesn't exist:", missingElement);
  console.log("Writing .textContent here would crash.");
}

// ---- OUTPUT ----
// Console: Script is at the end of body, so was the element found? true
//          What do we get if it doesn't exist: null
//          Writing .textContent here would crash.

// ---- ANSWER ----
// Placing the script at the end of body means every element is already in the DOM, so you don't get null.
