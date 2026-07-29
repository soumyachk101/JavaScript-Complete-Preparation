/* =============================================================
   10-DOM / 02-selecting-elements / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you count how many elements match a selector, and check if any match at all?

// ---- EXPLANATION ----
// To count: document.querySelectorAll(sel).length.
// Just want to know "does it exist"? document.querySelector(sel) !== null
// - this is faster, since it stops at the first match.
// Trap: using querySelectorAll just for an existence check is wasteful -
// it scans the entire page.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskCount = document.querySelectorAll(".task").length;
  console.log("Number of tasks:", taskCount);

  const hasAnyTask = document.querySelector(".task") !== null;
  console.log("Is there any task?", hasAnyTask);

  const hasDoneTask = document.querySelector(".task.done") !== null;
  console.log("Is there any done task?", hasDoneTask);

  const emptyMessage = taskCount === 0 ? "No tasks" : taskCount + " tasks remaining";
  document.getElementById("outputBox").textContent = emptyMessage;
}

// ---- OUTPUT ----
// Browser: #outputBox will show "3 tasks remaining".
// Console: Number of tasks: 3
//          Is there any task? true
//          Is there any done task? false

// ---- ANSWER ----
// For a count, use querySelectorAll(...).length; for just a check, use querySelector !== null.
