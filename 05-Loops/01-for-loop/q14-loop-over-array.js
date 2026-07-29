/* =============================================================
   05-Loops / 01-for-loop / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you loop over an array using a classic for loop with an index?

// ---- EXPLANATION ----
// Array indexes start at 0, and the last index is length - 1.
// So the condition should be index < array.length (using <= would give
// undefined at the end).

// ---- CODE ----
const fruitList = ["apple", "banana", "mango"];

for (let index = 0; index < fruitList.length; index++) {
  console.log(index, "->", fruitList[index]);
}

// Incorrect version (see what happens):
for (let index = 0; index <= fruitList.length; index++) {
  if (index === fruitList.length) console.log("WRONG:", fruitList[index]);
}

// ---- OUTPUT ----
// 0 -> apple
// 1 -> banana
// 2 -> mango
// WRONG: undefined

// ---- ANSWER ----
// From index = 0 up to index < length. Using <= gives undefined.
