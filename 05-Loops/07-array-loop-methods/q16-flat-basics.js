/* =============================================================
   05-Loops / 07-array-loop-methods / Q16
   ============================================================= */

// ---- QUESTION ----
// How does flat() work, and what is its default depth?

// ---- EXPLANATION ----
// flat() unwraps nested arrays. The default depth is 1, meaning it only
// unwraps one level. For deeper nesting, pass a depth number, or Infinity
// if you don't know how deep it goes. Bonus: flat() also removes empty
// slots (holes) in the array.

// ---- CODE ----
const nestedList = [1, [2, 3], [4, [5, [6]]]];

console.log("Default depth 1:", nestedList.flat());
console.log("Depth 2:", nestedList.flat(2));
console.log("Depth Infinity:", nestedList.flat(Infinity));

const sparseList = [1, , 3];
console.log("flat with a hole:", sparseList.flat());

// ---- OUTPUT ----
// Default depth 1: [ 1, 2, 3, 4, [ 5, [ 6 ] ] ]
// Depth 2: [ 1, 2, 3, 4, 5, [ 6 ] ]
// Depth Infinity: [ 1, 2, 3, 4, 5, 6 ]
// flat with a hole: [ 1, 3 ]

// ---- ANSWER ----
// flat() unwraps one level by default; use flat(Infinity) to fully unwrap it.
