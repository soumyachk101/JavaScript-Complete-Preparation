/* =============================================================
   10-DOM / 05-create-insert-remove / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you swap one element for another with replaceWith?

// ---- EXPLANATION ----
// oldElement.replaceWith(newElement) takes the old element out of the tree and
// drops the new one into exactly the same spot - no parent reference needed.
// Like append it accepts strings and several nodes, so you can replace one
// element with three.
// It returns undefined; the old element is not destroyed, it is just detached,
// so if you kept a variable you can put it back later.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  const oldTaskItem = taskListElement.children[0];
  console.log("about to replace:", oldTaskItem.textContent);

  const doneTaskItem = document.createElement("li");
  doneTaskItem.className = "task";
  doneTaskItem.textContent = "Replaced by replaceWith";

  oldTaskItem.replaceWith(doneTaskItem);

  console.log("first item now:", taskListElement.firstElementChild.textContent);
  console.log("count is unchanged:", taskListElement.children.length);
  console.log("the old item is detached, not deleted:", oldTaskItem.isConnected);
  console.log("its text still exists:", oldTaskItem.textContent);
}

// ---- OUTPUT ----
// Browser: the first task is swapped for "Replaced by replaceWith"; the list
//          still has the same number of items.
// Console: about to replace: Buy milk
//          first item now: Replaced by replaceWith
//          count is unchanged: 3
//          the old item is detached, not deleted: false
//          its text still exists: Buy milk

// ---- ANSWER ----
// replaceWith swaps an element for one or more nodes in place, called on the element itself.
