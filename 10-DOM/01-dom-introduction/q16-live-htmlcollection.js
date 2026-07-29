/* =============================================================
   10-DOM / 01-dom-introduction / Q16
   ============================================================= */

// ---- QUESTION ----
// What does it mean that `getElementsByClassName` returns a "live" collection?

// ---- EXPLANATION ----
// Live means: the collection stays connected to the DOM. Adding a new
// matching element makes the collection grow by itself - no need to select again.
// getElementsByClassName / getElementsByTagName / element.children -> all live.
// Trap: looping over a live collection while adding/removing elements
// causes an infinite loop or skipped items.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskItemCollection = document.getElementsByClassName("task");
  console.log("Tasks before:", taskItemCollection.length);

  const newTaskItem = document.createElement("li");
  newTaskItem.className = "task";
  newTaskItem.textContent = "New task";
  document.getElementById("taskList").appendChild(newTaskItem);

  console.log("After adding (without re-selecting):", taskItemCollection.length);
}

// ---- OUTPUT ----
// Browser: an item called "New task" is added to the list.
// Console: Tasks before: 3
//          After adding (without re-selecting): 4

// ---- ANSWER ----
// A live collection updates itself automatically when the DOM changes - no need to re-select.
