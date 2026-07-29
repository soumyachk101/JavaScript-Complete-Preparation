/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q11
   ============================================================= */

// ---- QUESTION ----
// Are both `0` and `-0` falsy in JavaScript, and how can `-0` be told apart
// from `0` when `===` says they are equal?

// ---- EXPLANATION ----
// JS actually has a distinct -0 value (because of IEEE 754 floating point).
// Both 0 and -0 are falsy, so inside an if there's no difference at all.
// `0 === -0` -> true, so a normal comparison can't tell them apart.
// `Object.is(0, -0)` -> false, this is the one easy way to distinguish them.
// `1 / -0` -> -Infinity, this can also be used to detect it.
// This difference rarely matters in practical code, but it does come up in interviews.

// ---- CODE ----
const positiveZero = 0;
const negativeZero = -0;

console.log("positiveZero =", positiveZero, "-> Boolean =", Boolean(positiveZero));
console.log("negativeZero =", negativeZero, "-> Boolean =", Boolean(negativeZero));

console.log("positiveZero === negativeZero ->", positiveZero === negativeZero);
console.log("Object.is(positiveZero, negativeZero) ->", Object.is(positiveZero, negativeZero));

console.log("1 / positiveZero =", 1 / positiveZero);
console.log("1 / negativeZero =", 1 / negativeZero);

if (!negativeZero) {
  console.log("-0 is falsy -> got true using !");
}

// ---- OUTPUT ----
// positiveZero = 0 -> Boolean = false
// negativeZero = -0 -> Boolean = false
// positiveZero === negativeZero -> true
// Object.is(positiveZero, negativeZero) -> false
// 1 / positiveZero = Infinity
// 1 / negativeZero = -Infinity
// -0 is falsy -> got true using !

// ---- ANSWER ----
// Both 0 and -0 are falsy and equal using ===.
// To tell them apart, use Object.is(0, -0) (gives false) or 1 / value.
