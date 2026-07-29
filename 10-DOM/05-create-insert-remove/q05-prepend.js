/* =============================================================
   10-DOM / 05-create-insert-remove / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you insert an element at the very TOP of a container?

// ---- EXPLANATION ----
// parent.prepend(node) inserts as the FIRST child - the mirror image of append.
// Like append, it takes strings and several nodes at once and returns undefined.
// Before prepend existed people wrote parent.insertBefore(node, parent.firstChild),
// which works but is noisy and breaks nothing only because insertBefore treats a
// null reference as "put it at the end".
// Newest-first feeds (notifications, chat, logs) are the everyday use.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");

  const newestTaskItem = document.createElement("li");
  newestTaskItem.className = "task";
  newestTaskItem.textContent = "Newest task (prepend)";

  taskListElement.prepend(newestTaskItem);

  console.log("first item now:", taskListElement.firstElementChild.textContent);
  console.log("total items:", taskListElement.children.length);

  const olderWayItem = document.createElement("li");
  olderWayItem.className = "task";
  olderWayItem.textContent = "Older way (insertBefore firstChild)";
  taskListElement.insertBefore(olderWayItem, taskListElement.firstChild);

  console.log("first item after the old way:", taskListElement.firstElementChild.textContent);
}

// ---- OUTPUT ----
// Browser: two new items appear at the top of the list, the "Older way" one first.
// Console: first item now: Newest task (prepend)
//          total items: 4
//          first item after the old way: Older way (insertBefore firstChild)

// ---- ANSWER ----
// prepend(node) inserts as the first child - the opposite of append.
