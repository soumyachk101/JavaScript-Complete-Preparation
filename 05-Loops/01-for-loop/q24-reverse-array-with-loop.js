/* =============================================================
   05-Loops / 01-for-loop / Q24
   ============================================================= */

// ---- QUESTION ----
// Reverse an array using a for loop, without changing the original array.

// ---- BEKKHA (Bangla) ----
// Shesh index (length - 1) theke shuru kore 0 porjonto ulto dike loop koro,
// ar prottek element notun array-te push koro.
// arr.reverse() ORIGINAL array bodle dey — tai notun array chaile ei upay
// ba [...arr].reverse() use koro.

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

// ---- UTTOR (short answer) ----
// index = length - 1 theke index >= 0 porjonto, index-- kore push koro.
