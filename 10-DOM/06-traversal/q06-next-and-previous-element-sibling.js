/* =============================================================
   10-DOM / 06-traversal / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you move sideways to the element before or after the current one?

// ---- EXPLANATION ----
// nextElementSibling and previousElementSibling move one step along the same
// parent, skipping text nodes.
// The first child has no previousElementSibling (null) and the last child has
// no nextElementSibling (null) - so check for null before you use the result.
// Real use: "move this item up/down", or "highlight the row after this one".

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  const middleTaskItem = taskListElement.children[1];

  console.log("current:", middleTaskItem.textContent.trim().split("\n")[0]);
  console.log("previous:", middleTaskItem.previousElementSibling.textContent.trim());
  console.log("next:", middleTaskItem.nextElementSibling.textContent.trim());

  const firstTaskItem = taskListElement.firstElementChild;
  console.log("first item's previous:", firstTaskItem.previousElementSibling);

  const lastTaskItem = taskListElement.lastElementChild;
  console.log("last item's next:", lastTaskItem.nextElementSibling);
}

// ---- OUTPUT ----
// Browser: nothing visible changes.
// Console: current: Write notes
//          previous: Buy milk
//          next: Call the plumber
//          first item's previous: null
//          last item's next: null

// ---- ANSWER ----
// nextElementSibling / previousElementSibling step to the neighbouring element and
// return null at the ends.
