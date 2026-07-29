/* =============================================================
   05-Loops / 05-for-of-for-in / Q07
   ============================================================= */

// ---- QUESTION ----
// How do you get the index while using `for...of` on an array?

// ---- BEKKHA (Bangla) ----
// array.entries() use koro — seta [index, value] jora dey.
// Tarpor destructuring diye duitoi ek sathe nao.

// ---- CODE ----
const taskList = ["code likho", "test koro", "deploy koro"];

for (const [taskIndex, taskName] of taskList.entries()) {
  console.log(taskIndex + 1, ".", taskName);
}

// ---- OUTPUT ----
// 1 . code likho
// 2 . test koro
// 3 . deploy koro

// ---- UTTOR (short answer) ----
// for (const [index, value] of array.entries())
