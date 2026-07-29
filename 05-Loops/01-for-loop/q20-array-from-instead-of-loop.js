/* =============================================================
   05-Loops / 01-for-loop / Q20
   ============================================================= */

// ---- QUESTION ----
// How can `Array.from` replace a for loop that builds an array?

// ---- BEKKHA (Bangla) ----
// Array.from({ length: n }, (value, index) => ...) — n ta element banay,
// prottek bar index dey (0 theke shuru).
// Prothom parameter (value) undefined thake, tai _ likhe ignore kora hoy.

// ---- CODE ----
// for loop version
const squaresWithLoop = [];
for (let number = 1; number <= 5; number++) {
  squaresWithLoop.push(number * number);
}

// Array.from version — ek line
const squaresWithArrayFrom = Array.from({ length: 5 }, (_, index) => (index + 1) ** 2);

console.log("loop diye     :", squaresWithLoop);
console.log("Array.from diye:", squaresWithArrayFrom);

// ---- OUTPUT ----
// loop diye     : [ 1, 4, 9, 16, 25 ]
// Array.from diye: [ 1, 4, 9, 16, 25 ]

// ---- UTTOR (short answer) ----
// Array.from({length: n}, (_, i) => ...) — choto array banate loop-er bikolpo.
