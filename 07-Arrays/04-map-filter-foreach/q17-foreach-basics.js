/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q17
   ============================================================= */

// ---- QUESTION ----
// How does forEach() loop over an array and what arguments does it receive?

// ---- EXPLANATION ----
// forEach() runs the callback for every element - it's the cleaner version of a for loop.
// The callback receives (element, index, array), just like map/filter.
// It doesn't build a new array - it's just for "do something with each item".
// Good for printing, updating the DOM, writing to a database, and similar tasks.

// ---- CODE ----
const taskList = ["Homework", "Make lunch box", "Repair the cycle"];

taskList.forEach(function (currentTask, currentIndex) {
  console.log("Task " + (currentIndex + 1) + " ->", currentTask);
});

console.log("total tasks ->", taskList.length);

// ---- OUTPUT ----
// Task 1 -> Homework
// Task 2 -> Make lunch box
// Task 3 -> Repair the cycle
// total tasks -> 3

// ---- ANSWER ----
// forEach() runs the callback for each element, and does not build a new array.
