/* =============================================================
   10-DOM / 05-create-insert-remove / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you delete an element from the page with remove()?

// ---- EXPLANATION ----
// element.remove() takes the element out of the document. No parent reference,
// no arguments, and it returns undefined.
// "Removed" does not mean "destroyed" - if a variable still points at it, the
// element survives in memory as a detached node with all its children, and you
// can insert it again later.
// Calling remove() twice is harmless; the second call simply does nothing.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  const lastTaskItem = taskListElement.lastElementChild;

  console.log("items before:", taskListElement.children.length);
  lastTaskItem.remove();
  console.log("items after:", taskListElement.children.length);

  console.log("still readable after removal:", lastTaskItem.textContent);
  console.log("isConnected:", lastTaskItem.isConnected);

  lastTaskItem.remove();
  console.log("removing twice is harmless, items:", taskListElement.children.length);

  taskListElement.append(lastTaskItem);
  console.log("put back, items:", taskListElement.children.length);
}

// ---- OUTPUT ----
// Browser: the last task disappears and then reappears at the bottom.
// Console: items before: 3
//          items after: 2
//          still readable after removal: Write code
//          isConnected: false
//          removing twice is harmless, items: 2
//          put back, items: 3

// ---- ANSWER ----
// element.remove() detaches the element from the document - it still exists if a variable holds it.
