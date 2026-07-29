/* =============================================================
   10-DOM / 01-dom-introduction / Q17
   ============================================================= */

// ---- QUESTION ----
// Why is the NodeList from `querySelectorAll` called "static"?

// ---- EXPLANATION ----
// querySelectorAll gives a snapshot - it holds the matching elements from
// the exact moment you called it.
// Adding a new element afterward doesn't grow that NodeList.
// Trap: if you hold onto an old NodeList after re-rendering a list, you're
// working with old (detached) elements.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskItemSnapshot = document.querySelectorAll(".task");
  console.log("Count in the snapshot:", taskItemSnapshot.length);

  const newTaskItem = document.createElement("li");
  newTaskItem.className = "task";
  newTaskItem.textContent = "One more task";
  document.getElementById("taskList").appendChild(newTaskItem);

  console.log("Old snapshot after adding:", taskItemSnapshot.length);
  console.log("Selecting fresh:", document.querySelectorAll(".task").length);
}

// ---- OUTPUT ----
// Browser: "One more task" gets added to the list.
// Console: Count in the snapshot: 3
//          Old snapshot after adding: 3
//          Selecting fresh: 4

// ---- ANSWER ----
// querySelectorAll gives a snapshot - later DOM changes aren't reflected in it.
