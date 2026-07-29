/* =============================================================
   10-DOM / 05-create-insert-remove / Q18
   ============================================================= */

// ---- QUESTION ----
// What is the classic pattern for turning an array into a list of elements?

// ---- EXPLANATION ----
// Create a fragment, loop over the array, build one element per item, append it
// to the fragment, and append the fragment to the real container once at the end.
// The whole loop happens off-document, so the page is touched exactly once.
// Use textContent for the item's text so that data containing "<" or "&" cannot
// turn into markup.
// This is the pattern behind every "render a list" function you will ever write.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  const taskTitles = ["Read the docs", "Write the code", "Fix the bug", "Ship it"];

  const listFragment = document.createDocumentFragment();

  taskTitles.forEach(function (taskTitle, taskIndex) {
    const taskItemElement = document.createElement("li");
    taskItemElement.className = "task";
    taskItemElement.textContent = taskTitle;
    taskItemElement.dataset.index = String(taskIndex);
    listFragment.append(taskItemElement);
  });

  console.log("built in memory:", listFragment.children.length);
  console.log("page untouched so far, items:", taskListElement.children.length);

  taskListElement.append(listFragment);

  console.log("items after one insertion:", taskListElement.children.length);
  console.log("last item:", taskListElement.lastElementChild.textContent);
  console.log("its data-index:", taskListElement.lastElementChild.dataset.index);
}

// ---- OUTPUT ----
// Browser: four new tasks appear at the bottom of the list, all at once.
// Console: built in memory: 4
//          page untouched so far, items: 3
//          items after one insertion: 7
//          last item: Ship it
//          its data-index: 3

// ---- ANSWER ----
// Build every item into a DocumentFragment inside the loop, then append the fragment once.
