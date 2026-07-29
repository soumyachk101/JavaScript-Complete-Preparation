/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q09
   ============================================================= */

// ---- QUESTION ----
// Why is `NaN` falsy, and what is the safe way to detect a NaN result after a
// failed number conversion?

// ---- EXPLANATION ----
// NaN means "Not a Number" - the result of a failed number calculation.
// NaN is falsy, so `if (NaN)` won't run its block.
// But `NaN === NaN` is false! NaN isn't even equal to itself.
// So NaN can't be detected with a comparison, you need `Number.isNaN()`.
// `Number("abc")` -> NaN, this kind of parse failure should always be checked.

// ---- CODE ----
const badPrice = Number("abc");

console.log("badPrice =", badPrice);
console.log("Boolean(badPrice) =", Boolean(badPrice));
console.log("badPrice === NaN ->", badPrice === NaN);
console.log("Number.isNaN(badPrice) ->", Number.isNaN(badPrice));

if (badPrice) {
  console.log("This line won't print, because NaN is falsy");
} else {
  console.log("NaN is falsy -> else block ran");
}

const goodPrice = Number("250");
console.log("goodPrice =", goodPrice, "-> Number.isNaN =", Number.isNaN(goodPrice));

if (Number.isNaN(badPrice)) {
  console.log("Correct way -> parsing failed, ask the user for a valid number");
}

// ---- OUTPUT ----
// badPrice = NaN
// Boolean(badPrice) = false
// badPrice === NaN -> false
// Number.isNaN(badPrice) -> true
// NaN is falsy -> else block ran
// goodPrice = 250 -> Number.isNaN = false
// Correct way -> parsing failed, ask the user for a valid number

// ---- ANSWER ----
// NaN is falsy, so if (NaN) skips its block.
// NaN === NaN is false, so always use Number.isNaN() to detect NaN.
