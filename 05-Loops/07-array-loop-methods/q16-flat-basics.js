/* =============================================================
   05-Loops / 07-array-loop-methods / Q16
   ============================================================= */

// ---- QUESTION ----
// How does flat() work, and what is its default depth?

// ---- BEKKHA (Bangla) ----
// flat() nested array-ke kholo kore. Default depth 1, mane shudhu ek stor
// khole. Beshi gobhir hole depth number dao, ba koto stor jano na thakle
// Infinity dao. Bonus: flat() array-er khali slot (hole) gulo bad dey.

// ---- CODE ----
const nestedList = [1, [2, 3], [4, [5, [6]]]];

console.log("Default depth 1:", nestedList.flat());
console.log("Depth 2:", nestedList.flat(2));
console.log("Depth Infinity:", nestedList.flat(Infinity));

const sparseList = [1, , 3];
console.log("Hole shoho flat:", sparseList.flat());

// ---- OUTPUT ----
// Default depth 1: [ 1, 2, 3, 4, [ 5, [ 6 ] ] ]
// Depth 2: [ 1, 2, 3, 4, 5, [ 6 ] ]
// Depth Infinity: [ 1, 2, 3, 4, 5, 6 ]
// Hole shoho flat: [ 1, 3 ]

// ---- UTTOR (short answer) ----
// flat() default 1 stor khole; puro khulte flat(Infinity) dao.
