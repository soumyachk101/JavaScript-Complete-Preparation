/* =============================================================
   03-Operators / 03-comparison / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you compare two computed decimal numbers correctly?

// ---- EXPLANATION ----
// Binary floating point cannot store 0.1 exactly, so 0.1 + 0.2 === 0.3 is false
// even though the mathematics is right.
// The fix is to test whether the difference is smaller than a tolerance rather
// than testing exact equality.
// Number.EPSILON (about 2.22e-16) is the smallest gap between 1 and the next
// representable number, so it works as a tolerance for values near 1.
// For large values the gaps are larger, so scale the tolerance by the magnitude
// of the operands - a fixed EPSILON alone is not enough.

// ---- CODE ----
const computedSum = 0.1 + 0.2;
console.log("0.1 + 0.2         :", computedSum);
console.log("=== 0.3           :", computedSum === 0.3);
console.log("difference        :", Math.abs(computedSum - 0.3));
console.log("Number.EPSILON    :", Number.EPSILON);

// Absolute tolerance: fine for small numbers.
function nearlyEqualAbsolute(leftValue, rightValue) {
  return Math.abs(leftValue - rightValue) < Number.EPSILON;
}
console.log("nearlyEqualAbsolute(0.1 + 0.2, 0.3):", nearlyEqualAbsolute(computedSum, 0.3));

// It breaks for large numbers, where the representable gaps are bigger.
const largeLeft = 1e16 + 1;
const largeRight = 1e16 + 2;
console.log("large values equal? :", largeLeft === largeRight);
console.log("absolute tolerance  :", nearlyEqualAbsolute(1e9 + 0.1 + 0.2, 1e9 + 0.3));

// Relative tolerance scales with magnitude.
function nearlyEqualRelative(leftValue, rightValue, toleranceFactor = Number.EPSILON) {
  const difference = Math.abs(leftValue - rightValue);
  const largestMagnitude = Math.max(Math.abs(leftValue), Math.abs(rightValue), 1);
  return difference <= toleranceFactor * largestMagnitude;
}
console.log("relative, small     :", nearlyEqualRelative(computedSum, 0.3));
console.log("relative, large     :", nearlyEqualRelative(1e9 + 0.1 + 0.2, 1e9 + 0.3));
console.log("relative, different :", nearlyEqualRelative(1, 1.5));

// ---- OUTPUT ----
// 0.1 + 0.2         : 0.30000000000000004
// === 0.3           : false
// difference        : 5.551115123125783e-17
// Number.EPSILON    : 2.220446049250313e-16
// nearlyEqualAbsolute(0.1 + 0.2, 0.3): true
// large values equal? : false
// absolute tolerance  : false
// relative, small     : true
// relative, large     : true
// relative, different : false

// ---- ANSWER ----
// Compare the absolute difference against a tolerance scaled by the magnitude of
// the values, not with ===.
