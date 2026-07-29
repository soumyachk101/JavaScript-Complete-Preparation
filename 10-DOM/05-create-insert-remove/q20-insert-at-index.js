/* =============================================================
   10-DOM / 05-create-insert-remove / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you insert an element at a specific index, like position 2 in a list?

// ---- EXPLANATION ----
// There is no insertAt() in the DOM. You find the element that currently sits at
// that index with children[index], then call before() on it.
// Use `children`, not `childNodes` - childNodes counts the whitespace text nodes
// between your tags, so the numbers would not line up with what you see.
// Edge case: if the index is past the end, children[index] is undefined and
// before() would throw, so fall back to append().

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");

  const insertTaskAt = function (containerElement, targetIndex, itemElement) {
    const elementAtIndex = containerElement.children[targetIndex];
    if (elementAtIndex) {
      elementAtIndex.before(itemElement);
    } else {
      containerElement.append(itemElement);
    }
  };

  const middleItem = document.createElement("li");
  middleItem.className = "task";
  middleItem.textContent = "Inserted at index 1";
  insertTaskAt(taskListElement, 1, middleItem);

  const pastTheEndItem = document.createElement("li");
  pastTheEndItem.className = "task";
  pastTheEndItem.textContent = "Index was too big, appended instead";
  insertTaskAt(taskListElement, 99, pastTheEndItem);

  console.log("item at index 1:", taskListElement.children[1].textContent);
  console.log("last item:", taskListElement.lastElementChild.textContent);
  console.log("total items:", taskListElement.children.length);
}

// ---- OUTPUT ----
// Browser: a new task appears as the second item, and another one at the end.
// Console: item at index 1: Inserted at index 1
//          last item: Index was too big, appended instead
//          total items: 5

// ---- ANSWER ----
// container.children[index].before(newNode) inserts at that index - fall back to append when the index is out of range.
