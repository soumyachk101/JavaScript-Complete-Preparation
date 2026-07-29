/* =============================================================
   10-DOM / 02-selecting-elements / Q07
   ============================================================= */

// ---- QUESTION ----
// If many elements match, which one does `querySelector` return?

// ---- EXPLANATION ----
// Only the one that comes first in document order (top to bottom).
// A common beginner bug: setting a style with ".task" and expecting all
// items to change, but only the first one changes.
// Need all of them? -> use querySelectorAll.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const oneTaskElement = document.querySelector(".task");
  oneTaskElement.style.color = "crimson";
  console.log("querySelector changed:", oneTaskElement.textContent);

  const allTaskNodeList = document.querySelectorAll(".task");
  console.log("But total matches were:", allTaskNodeList.length);

  allTaskNodeList.forEach(function (taskItemElement) {
    taskItemElement.style.fontWeight = "bold";
  });
  console.log("querySelectorAll made all of them bold.");
}

// ---- OUTPUT ----
// Browser: the first task item turns red, and all three tasks become bold.
// Console: querySelector changed: Learn selectors
//          But total matches were: 3
//          querySelectorAll made all of them bold.

// ---- ANSWER ----
// It gives only the first match - for all of them you need querySelectorAll.
