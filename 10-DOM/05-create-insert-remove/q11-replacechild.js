/* =============================================================
   10-DOM / 05-create-insert-remove / Q11
   ============================================================= */

// ---- QUESTION ----
// How does the older replaceChild work, and what is its classic trap?

// ---- EXPLANATION ----
// parent.replaceChild(newNode, oldNode) - the NEW node comes first and the OLD
// node second. That argument order is the trap; getting it backwards throws a
// NotFoundError, because the new node is not a child of the parent.
// It returns the node it removed, which is useful if you want to reuse it.
// It also needs a parent reference, which replaceWith does not.
// You will meet it in older code; write replaceWith in new code.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  const oldTaskItem = taskListElement.children[1];

  const replacementItem = document.createElement("li");
  replacementItem.className = "task";
  replacementItem.textContent = "Replaced by replaceChild";

  const removedItem = taskListElement.replaceChild(replacementItem, oldTaskItem);

  console.log("it returns the removed node:", removedItem === oldTaskItem);
  console.log("removed text:", removedItem.textContent);
  console.log("item at index 1 now:", taskListElement.children[1].textContent);

  try {
    taskListElement.replaceChild(taskListElement.children[0], document.createElement("li"));
  } catch (replaceError) {
    console.log("arguments the wrong way round:", replaceError.name);
  }
}

// ---- OUTPUT ----
// Browser: the second task is swapped for "Replaced by replaceChild".
// Console: it returns the removed node: true
//          removed text: Walk the dog
//          item at index 1 now: Replaced by replaceChild
//          arguments the wrong way round: NotFoundError

// ---- ANSWER ----
// replaceChild(newNode, oldNode) is the old parent-based swap and returns the removed node - new first, old second.
