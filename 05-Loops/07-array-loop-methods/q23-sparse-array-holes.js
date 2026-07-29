/* =============================================================
   05-Loops / 07-array-loop-methods / Q23
   ============================================================= */

// ---- QUESTION ----
// How do array methods behave with holes (empty slots) in a sparse array?

// ---- EXPLANATION ----
// Creating new Array(3) or [1, , 3] creates "holes" — the slot exists but
// has no value. forEach and map SKIP holes (map leaves the hole in the
// result). So new Array(3).map(...) does nothing at all — beginners often
// get stuck on this. Fix: use Array.from({ length: 3 }, ...) or fill(),
// since those place real undefined values.

// ---- CODE ----
const sparseList = new Array(3);

console.log("Sparse length:", sparseList.length);
let visitCount = 0;
sparseList.forEach(() => visitCount++);
console.log("how many times did forEach run?", visitCount);
console.log("attempting map:", sparseList.map(() => "x"));

console.log("using fill:", new Array(3).fill(0).map((currentValue, currentIndex) => currentIndex));
console.log("using Array.from:", Array.from({ length: 3 }, (unusedValue, currentIndex) => currentIndex));

// ---- OUTPUT ----
// Sparse length: 3
// how many times did forEach run? 0
// attempting map: [ <3 empty items> ]
// using fill: [ 0, 1, 2 ]
// using Array.from: [ 0, 1, 2 ]

// ---- ANSWER ----
// forEach/map skip holes; use new Array(n).fill() or Array.from() instead.
