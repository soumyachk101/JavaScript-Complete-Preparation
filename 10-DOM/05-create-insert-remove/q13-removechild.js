/* =============================================================
   10-DOM / 05-create-insert-remove / Q13
   ============================================================= */

// ---- QUESTION ----
// Why did removeChild need a parent reference, and how did people get one?

// ---- EXPLANATION ----
// parent.removeChild(child) is the old removal API: it is a method on the PARENT,
// so you cannot use it with only the child in hand.
// It returns the removed node, which remove() does not - that is the one real
// reason to still reach for it.
// The classic workaround was child.parentNode.removeChild(child), which is just
// element.remove() written the long way.
// If the node is not actually a child of that parent it throws NotFoundError.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  const firstTaskItem = taskListElement.children[0];

  const removedNode = taskListElement.removeChild(firstTaskItem);
  console.log("removeChild returns the node:", removedNode.textContent);
  console.log("items left:", taskListElement.children.length);

  const secondTaskItem = taskListElement.children[0];
  secondTaskItem.parentNode.removeChild(secondTaskItem);
  console.log("the parentNode trick also worked, items left:", taskListElement.children.length);

  try {
    taskListElement.removeChild(document.createElement("li"));
  } catch (removeError) {
    console.log("removing a node that is not a child:", removeError.name);
  }
}

// ---- OUTPUT ----
// Browser: the first two tasks disappear from the list.
// Console: removeChild returns the node: Buy milk
//          items left: 2
//          the parentNode trick also worked, items left: 1
//          removing a node that is not a child: NotFoundError

// ---- ANSWER ----
// removeChild lives on the parent and returns the removed node; child.remove() is the modern one-liner.
