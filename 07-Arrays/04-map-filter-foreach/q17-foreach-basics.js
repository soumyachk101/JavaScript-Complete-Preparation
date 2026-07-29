/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q17
   ============================================================= */

// ---- QUESTION ----
// How does forEach() loop over an array and what arguments does it receive?

// ---- BEKKHA (Bangla) ----
// forEach() protita element-er jonno callback chalay - for loop-er porishkar version.
// Callback pay (element, index, array), thik map/filter-er motoi.
// Kono notun array banay na - shudhu "kichu ekta koro" er jonno.
// Print kora, DOM update kora, database-e lekha - ei sob kaje bhalo.

// ---- CODE ----
const taskList = ["Homework", "Tiffin banano", "Cycle sarano"];

taskList.forEach(function (currentTask, currentIndex) {
  console.log("Task " + (currentIndex + 1) + " ->", currentTask);
});

console.log("total tasks ->", taskList.length);

// ---- OUTPUT ----
// Task 1 -> Homework
// Task 2 -> Tiffin banano
// Task 3 -> Cycle sarano
// total tasks -> 3

// ---- UTTOR (short answer) ----
// forEach() protita element-e callback chalay, notun array banay na.
