/* =============================================================
   05-Loops / 05-for-of-for-in / Q07
   ============================================================= */

// ---- QUESTION ----
// How do you get the index while using `for...of` on an array?

// ---- EXPLANATION ----
// Use array.entries() — it gives [index, value] pairs.
// Then use destructuring to get both at once.

// ---- CODE ----
const taskList = ["write code", "run tests", "deploy"];

for (const [taskIndex, taskName] of taskList.entries()) {
  console.log(taskIndex + 1, ".", taskName);
}

// ---- OUTPUT ----
// 1 . write code
// 2 . run tests
// 3 . deploy

// ---- ANSWER ----
// for (const [index, value] of array.entries())
