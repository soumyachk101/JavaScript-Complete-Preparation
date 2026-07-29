/* =============================================================
   10-DOM / 02-selecting-elements / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you select specific items from a list, such as every second item?

// ---- EXPLANATION ----
// A CSS pseudo-class works in querySelectorAll: li:nth-child(2n) means the
// 2nd, 4th, ... item.
// Alternative: select everything and filter in JS - by index.
// Which is better? For a simple pattern, a CSS selector is shorter and
// faster; for complex logic (like matching text), use a JS filter.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const evenTaskList = document.querySelectorAll("#taskList li:nth-child(2n)");
  console.log("items at even positions:", evenTaskList.length);
  evenTaskList.forEach(function (taskItemElement) {
    taskItemElement.style.background = "#eef";
  });

  const allTaskArray = [...document.querySelectorAll("#taskList li")];
  const learnTaskArray = allTaskArray.filter(function (taskItemElement) {
    return taskItemElement.textContent.includes("Learn");
  });
  console.log("items containing 'Learn':", learnTaskArray.length);
}

// ---- OUTPUT ----
// Browser: the 2nd list item's background turns light blue.
// Console: items at even positions: 1
//          items containing 'Learn': 2

// ---- ANSWER ----
// For position-based work use a CSS pseudo-class (:nth-child), for content-based work use a JS filter.
