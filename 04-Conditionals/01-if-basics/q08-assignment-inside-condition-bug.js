/* =============================================================
   04-Conditionals / 01-if-basics / Q08
   ============================================================= */

// ---- QUESTION ----
// What actually happens when you write `if (userAge = 5)` with a single
// equals sign instead of `if (userAge === 5)`?

// ---- EXPLANATION ----
// A single `=` means assignment, while `===` means comparison.
// `if (userAge = 5)` first sets userAge to 5, then that 5 becomes the condition.
// 5 is truthy, so the block always runs - and the variable's old value is lost.
// If you assign 0 instead, then 0 is falsy and the block never runs - equally wrong.
// Remember: seeing `=` in a condition is almost always a bug.

// ---- CODE ----
let userAge = 30;
console.log("Initially userAge =", userAge);

if (userAge = 5) {
  console.log("BUG: block ran, because (userAge = 5) returns 5 and 5 is truthy");
}
console.log("After the if, userAge =", userAge, "-> the old 30 is lost");

let orderTotal = 99;
if (orderTotal = 0) {
  console.log("This line won't print, because 0 is falsy");
}
console.log("orderTotal is now =", orderTotal, "-> this changed silently too");

let correctAge = 30;
if (correctAge === 5) {
  console.log("This line won't print, === compared correctly");
}
console.log("correctAge is still =", correctAge);

// ---- OUTPUT ----
// Initially userAge = 30
// BUG: block ran, because (userAge = 5) returns 5 and 5 is truthy
// After the if, userAge = 5 -> the old 30 is lost
// orderTotal is now = 0 -> this changed silently too
// correctAge is still = 30

// ---- ANSWER ----
// if (userAge = 5) doesn't compare, it assigns and turns the assigned value into the condition.
// Always write === when you mean to compare.
