/* =============================================================
   05-Loops / 01-for-loop / Q24
   ============================================================= */

// ---- QUESTION ----
// Reverse an array using a for loop, without changing the original array.

// ---- EXPLANATION ----
// Start from the last index (length - 1) and loop backward down to 0,
// pushing each element into a new array.
// arr.reverse() mutates the ORIGINAL array — so if you want a new array,
// use this approach or [...arr].reverse() instead.

// ---- CODE ----
const originalList = [1, 2, 3, 4];
const reversedList = [];

for (let index = originalList.length - 1; index >= 0; index--) {
  reversedList.push(originalList[index]);
}

console.log("original:", originalList);
console.log("reversed:", reversedList);

// ---- OUTPUT ----
// original: [ 1, 2, 3, 4 ]
// reversed: [ 4, 3, 2, 1 ]

// ---- ANSWER ----
// From index = length - 1 down to index >= 0, push while doing index--.
