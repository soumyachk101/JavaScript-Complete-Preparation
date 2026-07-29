/* =============================================================
   10-DOM / 06-traversal / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you check whether one element sits inside another?

// ---- EXPLANATION ----
// parentElement.contains(childElement) returns true if the child is anywhere
// inside the parent - at any depth, not just one level down.
// Careful: an element contains ITSELF, so card.contains(card) is true.
// Real use: "did this click happen outside my dropdown?" - if the container does
// not contain the clicked target, close the dropdown.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const cardContainerElement = document.getElementById("cardContainer");
  const firstCardButton = document.querySelector(".card-button");
  const taskListElement = document.getElementById("taskList");

  console.log("container contains the deep button?", cardContainerElement.contains(firstCardButton));
  console.log("container contains itself?", cardContainerElement.contains(cardContainerElement));
  console.log("container contains a task item?", cardContainerElement.contains(taskListElement.firstElementChild));

  const subTaskListElement = document.getElementById("subTaskList");
  console.log("taskList contains the nested list?", taskListElement.contains(subTaskListElement));
  console.log("body contains everything?", document.body.contains(firstCardButton));
}

// ---- OUTPUT ----
// Browser: nothing visible changes.
// Console: container contains the deep button? true
//          container contains itself? true
//          container contains a task item? false
//          taskList contains the nested list? true
//          body contains everything? true

// ---- ANSWER ----
// contains(node) is true when the node is inside at any depth - and an element
// counts as containing itself.
