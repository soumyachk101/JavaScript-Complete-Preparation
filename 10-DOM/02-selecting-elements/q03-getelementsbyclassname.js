/* =============================================================
   10-DOM / 02-selecting-elements / Q03
   ============================================================= */

// ---- QUESTION ----
// How does `getElementsByClassName` work and what does it return?

// ---- EXPLANATION ----
// Given a class name, it gives an HTMLCollection of ALL matching elements.
// If nothing matches, it gives an empty collection (length 0), not null.
// Trap: it's not an array - there's no forEach. It has index and length,
// so you need a for loop or Array.from.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskItemCollection = document.getElementsByClassName("task");

  console.log("How many found:", taskItemCollection.length);
  console.log("First item:", taskItemCollection[0].textContent);

  for (let itemIndex = 0; itemIndex < taskItemCollection.length; itemIndex++) {
    console.log(itemIndex, "->", taskItemCollection[itemIndex].textContent);
  }

  const noMatchCollection = document.getElementsByClassName("nothing-here");
  console.log("if nothing found:", noMatchCollection.length, "(not null)");
}

// ---- OUTPUT ----
// Console: How many found: 3
//          First item: Learn selectors
//          0 -> Learn selectors
//          1 -> Learn events
//          2 -> Build a todo app
//          if nothing found: 0 (not null)

// ---- ANSWER ----
// It gives a live HTMLCollection of all matching elements by class; if none found, length is 0.
