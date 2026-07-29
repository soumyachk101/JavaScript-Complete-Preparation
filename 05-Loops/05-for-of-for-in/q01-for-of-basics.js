/* =============================================================
   05-Loops / 05-for-of-for-in / Q01
   ============================================================= */

// ---- QUESTION ----
// What does `for...of` give you on each iteration?

// ---- EXPLANATION ----
// It gives you the VALUE — not the index. So it's the clearest way to loop
// over an array. Use it whenever you don't need the index: no length, no
// i++, no off-by-one bugs.

// ---- CODE ----
const fruitList = ["apple", "banana", "mango"];

for (const currentFruit of fruitList) {
  console.log("fruit:", currentFruit);
}

// Compare with the classic for loop:
for (let index = 0; index < fruitList.length; index++) {
  console.log("using index:", fruitList[index]);
}

// ---- OUTPUT ----
// fruit: apple
// fruit: banana
// fruit: mango
// using index: apple
// using index: banana
// using index: mango

// ---- ANSWER ----
// for...of gives values. The clearest loop for arrays.
