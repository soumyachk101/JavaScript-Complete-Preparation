/* =============================================================
   05-Loops / 07-array-loop-methods / Q22
   ============================================================= */

// ---- QUESTION ----
// Why does ["1", "2", "3"].map(parseInt) not give [1, 2, 3]?

// ---- EXPLANATION ----
// map gives its callback THREE arguments: (value, index, array). parseInt
// only takes two: (string, radix). So the index silently becomes the
// radix. parseInt("1", 0) -> 1 (0 means default base 10),
// parseInt("2", 1) -> NaN (radix 1 is invalid), parseInt("3", 2) -> NaN
// (3 doesn't exist in binary). Fix: write your own arrow function or use Number.

// ---- CODE ----
const stringNumberList = ["1", "2", "3"];

console.log("map(parseInt):", stringNumberList.map(parseInt));
console.log("what's happening:", parseInt("1", 0), parseInt("2", 1), parseInt("3", 2));

console.log("Fix 1 (Number):", stringNumberList.map(Number));
console.log("Fix 2 (arrow):", stringNumberList.map((currentText) => parseInt(currentText, 10)));

// ---- OUTPUT ----
// map(parseInt): [ 1, NaN, NaN ]
// what's happening: 1 NaN NaN
// Fix 1 (Number): [ 1, 2, 3 ]
// Fix 2 (arrow): [ 1, 2, 3 ]

// ---- ANSWER ----
// map turns the index into parseInt's radix; use map(Number) or an explicit arrow instead.
