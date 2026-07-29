/* =============================================================
   05-Loops / 07-array-loop-methods / Q22
   ============================================================= */

// ---- QUESTION ----
// Why does ["1", "2", "3"].map(parseInt) not give [1, 2, 3]?

// ---- BEKKHA (Bangla) ----
// map callback-ke TIN-TA argument dey: (value, index, array). parseInt
// dui-ta ney: (string, radix). Tai index chup-chap radix hoye jay.
// parseInt("1", 0) -> 1 (0 mane default 10), parseInt("2", 1) -> NaN
// (radix 1 invalid), parseInt("3", 2) -> NaN (binary-te 3 nei). Fix:
// nijer arrow function likho ba Number use koro.

// ---- CODE ----
const stringNumberList = ["1", "2", "3"];

console.log("map(parseInt):", stringNumberList.map(parseInt));
console.log("Ki hocche:", parseInt("1", 0), parseInt("2", 1), parseInt("3", 2));

console.log("Fix 1 (Number):", stringNumberList.map(Number));
console.log("Fix 2 (arrow):", stringNumberList.map((currentText) => parseInt(currentText, 10)));

// ---- OUTPUT ----
// map(parseInt): [ 1, NaN, NaN ]
// Ki hocche: 1 NaN NaN
// Fix 1 (Number): [ 1, 2, 3 ]
// Fix 2 (arrow): [ 1, 2, 3 ]

// ---- UTTOR (short answer) ----
// map index-ke parseInt-er radix banie dey; map(Number) ba explicit arrow use koro.
