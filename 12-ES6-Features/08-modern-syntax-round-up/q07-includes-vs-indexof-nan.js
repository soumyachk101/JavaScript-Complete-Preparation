/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q07
   ============================================================= */

// ---- QUESTION ----
// Why does `array.indexOf(NaN)` always return -1 even when `NaN` is in the
// array, and how does `array.includes(NaN)` correctly find it?

// ---- EXPLANATION ----
// `indexOf` compares elements using strict equality (`===`), and `NaN ===
// NaN` is famously `false` - so `indexOf` can never locate a `NaN` in an
// array, no matter how many are there. `includes` instead uses the
// SameValueZero algorithm, which treats `NaN` as equal to `NaN` (it is the
// same algorithm Map/Set keys use). This is the classic reason to prefer
// `includes` for simple membership checks.

// ---- CODE ----
const numbersWithNaN = [1, 2, NaN, 4];

console.log("indexOf(NaN) ->", numbersWithNaN.indexOf(NaN));
console.log("includes(NaN) ->", numbersWithNaN.includes(NaN));

console.log("NaN === NaN ?", NaN === NaN);
console.log("indexOf(2) still works ->", numbersWithNaN.indexOf(2));
console.log("includes(2) still works ->", numbersWithNaN.includes(2));

// ---- OUTPUT ----
// indexOf(NaN) -> -1
// includes(NaN) -> true
// NaN === NaN ? false
// indexOf(2) still works -> 1
// includes(2) still works -> true

// ---- ANSWER ----
// `indexOf` uses strict equality so it can never find NaN; `includes` uses
// SameValueZero, which correctly treats NaN as equal to itself.
