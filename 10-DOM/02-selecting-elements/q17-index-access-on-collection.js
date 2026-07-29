/* =============================================================
   10-DOM / 02-selecting-elements / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you get the first, last and Nth element from a NodeList safely?

// ---- EXPLANATION ----
// By index: list[0] is first, list[list.length - 1] is last.
// NodeList also has an .item(i) method, and converting to an array lets
// you use .at(-1).
// Trap: on an empty list, list[0] gives undefined (not null), and
// accessing a property on it crashes - check the length first.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskNodeList = document.querySelectorAll(".task");

  console.log("First:", taskNodeList[0].textContent);
  console.log("Last:", taskNodeList[taskNodeList.length - 1].textContent);
  console.log("with item(1):", taskNodeList.item(1).textContent);
  console.log("array + at(-1):", [...taskNodeList].at(-1).textContent);

  const emptyNodeList = document.querySelectorAll(".no-such-class");
  console.log("[0] of an empty list:", emptyNodeList[0]);
}

// ---- OUTPUT ----
// Console: First: Learn selectors
//          Last: Build a todo app
//          with item(1): Learn events
//          array + at(-1): Build a todo app
//          [0] of an empty list: undefined

// ---- ANSWER ----
// list[0] / list[length-1] / .item(i); on an empty list you'll get undefined, check first.
