/* =============================================================
   03-Operators / 03-comparison / Q16
   ============================================================= */

// ---- QUESTION ----
// What does Object.is do that === does not?

// ---- EXPLANATION ----
// Object.is is "same value" equality. It agrees with === on almost everything
// and differs in exactly two places.
// First, Object.is(NaN, NaN) is true, while NaN === NaN is false.
// Second, Object.is(0, -0) is false, while 0 === -0 is true.
// It does no type conversion at all, so it is never a substitute for ===; it is
// the tool for the two edge cases, and it is what powers Array.prototype.includes
// and Map/Set key matching (which use SameValueZero, treating +0 and -0 as one).

// ---- CODE ----
const comparisonPairs = [
  [NaN, NaN],
  [0, -0],
  [1, 1],
  ["a", "a"],
  [null, null],
  [null, undefined],
  ["1", 1],
];

for (const [leftValue, rightValue] of comparisonPairs) {
  console.log(
    (String(leftValue) + " vs " + String(rightValue)).padEnd(20),
    "| ===:", String(leftValue === rightValue).padEnd(6),
    "| Object.is:", Object.is(leftValue, rightValue)
  );
}

// -0 really can appear in ordinary arithmetic.
const negativeZero = -1 * 0;
console.log("negativeZero          :", negativeZero);
console.log("negativeZero === 0    :", negativeZero === 0);
console.log("Object.is(-0, 0)      :", Object.is(negativeZero, 0));
console.log("1 / negativeZero      :", 1 / negativeZero);

// Set and includes use SameValueZero: NaN matches, -0 matches 0.
console.log("[NaN].includes(NaN)   :", [NaN].includes(NaN));
console.log("[-0].includes(0)      :", [-0].includes(0));
console.log("new Set([0, -0]).size :", new Set([0, -0]).size);

// ---- OUTPUT ----
// PENDING

// ---- ANSWER ----
// Object.is matches === except that NaN equals NaN and 0 does not equal -0.
