/* =============================================================
   10-DOM / 05-create-insert-remove / Q09
   ============================================================= */

// ---- QUESTION ----
// How does the older insertBefore work, and why did before/after replace it?

// ---- EXPLANATION ----
// parent.insertBefore(newNode, referenceNode) inserts newNode immediately in
// front of referenceNode - so you need the PARENT as well as the neighbour.
// If referenceNode is null it appends at the end, which is a surprising rule
// that has hidden plenty of bugs.
// There is no "insertAfter" in the DOM; people had to write
// parent.insertBefore(newNode, referenceNode.nextSibling).
// before() and after() do the same job from the neighbour alone, so today you
// only need insertBefore for very old browsers or existing code.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  const referenceTaskItem = taskListElement.children[1];

  const oldWayItem = document.createElement("li");
  oldWayItem.className = "task";
  oldWayItem.textContent = "insertBefore (old way)";
  taskListElement.insertBefore(oldWayItem, referenceTaskItem);

  const newWayItem = document.createElement("li");
  newWayItem.className = "task";
  newWayItem.textContent = "before() (new way)";
  referenceTaskItem.before(newWayItem);

  console.log("both landed above the reference:", taskListElement.children[1].textContent);
  console.log("and:", taskListElement.children[2].textContent);

  const endItem = document.createElement("li");
  endItem.className = "task";
  endItem.textContent = "reference was null -> went to the end";
  taskListElement.insertBefore(endItem, null);
  console.log("last item:", taskListElement.lastElementChild.textContent);
}

// ---- OUTPUT ----
// Browser: two items appear above the second task, and one more at the very end.
// Console: both landed above the reference: insertBefore (old way)
//          and: before() (new way)
//          last item: reference was null -> went to the end

// ---- ANSWER ----
// insertBefore needs the parent plus a reference node (null means append); before/after do it from the neighbour alone.
