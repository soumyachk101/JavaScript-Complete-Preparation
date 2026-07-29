/* =============================================================
   05-Loops / 01-for-loop / Q20
   ============================================================= */

// ---- QUESTION ----
// How can `Array.from` replace a for loop that builds an array?

// ---- EXPLANATION ----
// Array.from({ length: n }, (value, index) => ...) creates n elements,
// providing the index each time (starting from 0).
// The first parameter (value) is undefined, so it's conventionally named
// _ to signal it's ignored.

// ---- CODE ----
// for loop version
const squaresWithLoop = [];
for (let number = 1; number <= 5; number++) {
  squaresWithLoop.push(number * number);
}

// Array.from version — one line
const squaresWithArrayFrom = Array.from({ length: 5 }, (_, index) => (index + 1) ** 2);

console.log("with loop      :", squaresWithLoop);
console.log("with Array.from:", squaresWithArrayFrom);

// ---- OUTPUT ----
// with loop      : [ 1, 4, 9, 16, 25 ]
// with Array.from: [ 1, 4, 9, 16, 25 ]

// ---- ANSWER ----
// Array.from({length: n}, (_, i) => ...) — an alternative to a loop for building small arrays.
