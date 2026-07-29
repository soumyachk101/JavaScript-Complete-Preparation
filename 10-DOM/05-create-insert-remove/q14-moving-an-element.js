/* =============================================================
   10-DOM / 05-create-insert-remove / Q14
   ============================================================= */

// ---- QUESTION ----
// What happens if you append an element that is already somewhere on the page?

// ---- EXPLANATION ----
// A node can only live in ONE place in the tree. Inserting an element that
// already has a parent MOVES it - the browser removes it from the old spot
// first, automatically.
// So you never need to remove-then-append; a single append is the whole move.
// The element keeps its children, its attributes and its event listeners while
// it travels, which is what makes drag-and-drop and reordering cheap.
// If you actually wanted a second copy you needed cloneNode, not append.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  const cardContainerElement = document.getElementById("cardContainer");
  const travellingItem = taskListElement.children[0];

  console.log("its parent at the start:", travellingItem.parentNode.id);
  console.log("tasks in the list:", taskListElement.children.length);

  cardContainerElement.append(travellingItem);

  console.log("its parent after append:", travellingItem.parentNode.id);
  console.log("tasks left in the list:", taskListElement.children.length);
  console.log("it is not in two places:", taskListElement.contains(travellingItem));

  taskListElement.append(travellingItem);
  console.log("moved back, tasks in the list:", taskListElement.children.length);
}

// ---- OUTPUT ----
// Browser: the first task jumps out of the list into the card container, then
//          jumps back as the last item of the list.
// Console: its parent at the start: taskList
//          tasks in the list: 3
//          its parent after append: cardContainer
//          tasks left in the list: 2
//          it is not in two places: false
//          moved back, tasks in the list: 3

// ---- ANSWER ----
// Appending an attached element moves it - a node can only exist in one place at a time.
