/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you swap the values of two variables?

// ---- EXPLANATION ----
// The classic way needs a third temporary variable, because the moment you
// write first = second the original value of first is gone.
// Modern JavaScript can do it in one line with array destructuring:
// [first, second] = [second, first]. The right hand side is built first, so
// no value is lost.

// ---- CODE ----
let firstBox = "apple";
let secondBox = "banana";

// Old way, with a temporary holder:
const temporaryBox = firstBox;
firstBox = secondBox;
secondBox = temporaryBox;
console.log("After temp-variable swap:", firstBox, secondBox);

// Modern way, destructuring:
[firstBox, secondBox] = [secondBox, firstBox];
console.log("After destructuring swap:", firstBox, secondBox);

// ---- OUTPUT ----
// After temp-variable swap: banana apple
// After destructuring swap: apple banana

// ---- ANSWER ----
// Use a temporary variable, or the one-liner [a, b] = [b, a].
