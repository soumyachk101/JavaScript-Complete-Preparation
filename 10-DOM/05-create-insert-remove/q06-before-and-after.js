/* =============================================================
   10-DOM / 05-create-insert-remove / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you insert a node next to an existing element instead of inside it?

// ---- EXPLANATION ----
// You call before() and after() on the SIBLING you already have, not on the
// parent - so you never need a parent reference.
// element.before(node) puts the node just above it, element.after(node) just
// below it, both as children of the same parent.
// They accept strings and several nodes, like append.
// Gotcha: the element must already be in the tree. On a detached element there
// is no parent, so the call silently does nothing.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  const secondTaskItem = taskListElement.children[1];

  const itemAbove = document.createElement("li");
  itemAbove.className = "task";
  itemAbove.textContent = "Inserted with before()";

  const itemBelow = document.createElement("li");
  itemBelow.className = "task";
  itemBelow.textContent = "Inserted with after()";

  secondTaskItem.before(itemAbove);
  secondTaskItem.after(itemBelow);

  console.log("total items now:", taskListElement.children.length);
  console.log("item at index 1:", taskListElement.children[1].textContent);
  console.log("item at index 3:", taskListElement.children[3].textContent);

  const detachedItem = document.createElement("li");
  detachedItem.before(document.createElement("li"));
  console.log("before() on a detached element did nothing:", detachedItem.parentNode);
}

// ---- OUTPUT ----
// Browser: "Inserted with before()" appears above the second task and
//          "Inserted with after()" appears below it.
// Console: total items now: 5
//          item at index 1: Inserted with before()
//          item at index 3: Inserted with after()
//          before() on a detached element did nothing: null

// ---- ANSWER ----
// before/after insert as siblings of the element you call them on - no parent reference needed.
