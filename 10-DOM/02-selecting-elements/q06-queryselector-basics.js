/* =============================================================
   10-DOM / 02-selecting-elements / Q06
   ============================================================= */

// ---- QUESTION ----
// What is `querySelector` and how is its argument different from `getElementById`?

// ---- EXPLANATION ----
// querySelector takes a CSS selector - so "#id", ".class", "tag", all
// work.
// It returns the FIRST match, or null if not found.
// With getElementById you only give the id's name, but here you NEED the "#".
// Trap: forgetting the "#" makes the browser think it's a tag name -> null.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const pageTitleElement = document.querySelector("#pageTitle");
  console.log("with an id:", pageTitleElement.textContent);

  const firstTaskElement = document.querySelector(".task");
  console.log("with a class (the first one):", firstTaskElement.textContent);

  const firstListElement = document.querySelector("ul");
  console.log("with a tag:", firstListElement.id);

  console.log("forgetting the '#':", document.querySelector("pageTitle"));
}

// ---- OUTPUT ----
// Console: with an id: DOM Practice Page
//          with a class (the first one): Learn selectors
//          with a tag: taskList
//          forgetting the '#': null

// ---- ANSWER ----
// querySelector takes a CSS selector and returns the first match; an id needs a "#".
