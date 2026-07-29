/* =============================================================
   02-DataTypes / 01-types-overview / Q15  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Write a describeValue() helper that reports the correct type name for any
// input, including null, arrays and NaN, and run it over a mixed list.

// ---- EXPLANATION ----
// Order matters. Check null first (typeof lies about it), then arrays with
// Array.isArray, then NaN with Number.isNaN, and only then fall back to
// typeof.
// Writing this once teaches every typeof trap in one place.

// ---- CODE ----
function describeValue(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (Number.isNaN(value)) return "NaN";
  return typeof value;
}

const mixedValues = [
  42, "hello", true, null, undefined,
  [1, 2], { name: "Soumya" }, NaN,
  function () {}, Symbol("id"), 10n,
];

for (const currentValue of mixedValues) {
  console.log(describeValue(currentValue));
}

// ---- OUTPUT ----
// number
// string
// boolean
// null
// undefined
// array
// object
// NaN
// function
// symbol
// bigint

// ---- ANSWER ----
// Check null, then Array.isArray, then Number.isNaN, and only then typeof -
// that order covers every trap.
