/* =============================================================
   10-DOM / 02-selecting-elements / Q24
   ============================================================= */

// ---- QUESTION ----
// PRACTICE: Select every task item, number them, and show the total inside #outputBox.

// ---- EXPLANATION ----
// Everything comes together here: querySelectorAll -> forEach -> changing
// textContent -> reporting the count.
// For numbering, forEach's second parameter (index) is used, no separate counter variable needed.
// Trap: index starts at 0, so index + 1 needs to be used for display.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskItemNodeList = document.querySelectorAll("#taskList .task");

  taskItemNodeList.forEach(function (taskItemElement, itemIndex) {
    taskItemElement.textContent = (itemIndex + 1) + ". " + taskItemElement.textContent;
  });

  const outputBoxElement = document.getElementById("outputBox");
  outputBoxElement.textContent = "Total tasks: " + taskItemNodeList.length;

  console.log("Numbering done, total:", taskItemNodeList.length);
  console.log("Last item is now:", taskItemNodeList[taskItemNodeList.length - 1].textContent);
}

// ---- OUTPUT ----
// Browser: the list will show -
//          1. Learn selectors
//          2. Learn events
//          3. Build a todo app
//          #outputBox will show "Total tasks: 3"
// Console: Numbering done, total: 3
//          Last item is now: 3. Build a todo app

// ---- ANSWER ----
// Use querySelectorAll + forEach(el, index) to number items, and length for the total.
