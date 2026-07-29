/* =============================================================
   10-DOM / 06-traversal / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you find out an element's position among its siblings?

// ---- EXPLANATION ----
// The DOM has no indexOf, so convert parentElement.children into a real array
// first and then use indexOf.
// Array.prototype.indexOf.call(...) does the same without building an array,
// which is the trick you will see in older code.
// Real use: "which tab was clicked?" - the index tells you which panel to open.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const lastTaskItem = document.getElementById("taskList").lastElementChild;

  const siblingArray = Array.from(lastTaskItem.parentElement.children);
  const positionIndex = siblingArray.indexOf(lastTaskItem);

  console.log("text:", lastTaskItem.textContent.trim());
  console.log("index (from 0):", positionIndex);
  console.log("position (from 1):", positionIndex + 1);

  const secondCardElement = document.querySelectorAll(".card")[1];
  const cardIndex = Array.from(secondCardElement.parentElement.children).indexOf(secondCardElement);
  console.log("second card's index:", cardIndex);

  document.getElementById("outputBox").textContent =
    "Last task is item number " + (positionIndex + 1);
}

// ---- OUTPUT ----
// Browser: #outputBox shows - Last task is item number 3
// Console: text: Call the plumber
//          index (from 0): 2
//          position (from 1): 3
//          second card's index: 1

// ---- ANSWER ----
// Array.from(element.parentElement.children).indexOf(element) gives the zero-based
// position.
