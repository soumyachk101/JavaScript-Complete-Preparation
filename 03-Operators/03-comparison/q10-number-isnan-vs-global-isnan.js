/* =============================================================
   03-Operators / 03-comparison / Q10
   ============================================================= */

// ---- QUESTION ----
// What is the difference between Number.isNaN and the global isNaN?

// ---- EXPLANATION ----
// The global isNaN CONVERTS its argument to a number first, so isNaN("abc") is
// true - but so is isNaN(undefined) and isNaN({}), even though those are not NaN.
// Number.isNaN does no conversion: it returns true only for the actual NaN value.
// Practically you rarely want either - Number.isFinite answers the real question
// "is this a usable number?" by rejecting NaN, Infinity and non-numbers at once.
// Use Number.isNaN when you specifically need to detect a failed computation.

// ---- CODE ----
const valuesToCheck = [NaN, "abc", "42", undefined, null, {}, "", true, Infinity];

for (const currentValue of valuesToCheck) {
  console.log(
    String(JSON.stringify(currentValue)).padEnd(12),
    "| isNaN:", String(isNaN(currentValue)).padEnd(5),
    "| Number.isNaN:", String(Number.isNaN(currentValue)).padEnd(5),
    "| Number.isFinite:", Number.isFinite(currentValue)
  );
}

// Real check: is this user input usable as a number?
function isUsableNumber(rawValue) {
  return Number.isFinite(Number(rawValue)) && String(rawValue).trim() !== "";
}

for (const inputValue of ["42", "3.5", "abc", "", "  ", "Infinity"]) {
  console.log("isUsableNumber(" + JSON.stringify(inputValue) + ") ->", isUsableNumber(inputValue));
}

// ---- OUTPUT ----
// null         | isNaN: true  | Number.isNaN: true  | Number.isFinite: false
// "abc"        | isNaN: true  | Number.isNaN: false | Number.isFinite: false
// "42"         | isNaN: false | Number.isNaN: false | Number.isFinite: false
// undefined    | isNaN: true  | Number.isNaN: false | Number.isFinite: false
// null         | isNaN: false | Number.isNaN: false | Number.isFinite: false
// {}           | isNaN: true  | Number.isNaN: false | Number.isFinite: false
// ""           | isNaN: false | Number.isNaN: false | Number.isFinite: false
// true         | isNaN: false | Number.isNaN: false | Number.isFinite: false
// null         | isNaN: false | Number.isNaN: false | Number.isFinite: false
// isUsableNumber("42") -> true
// isUsableNumber("3.5") -> true
// isUsableNumber("abc") -> false
// isUsableNumber("") -> false
// isUsableNumber("  ") -> false
// isUsableNumber("Infinity") -> false

// ---- ANSWER ----
// Global isNaN converts first and gives false positives; Number.isNaN checks for
// the real NaN, and Number.isFinite is usually what you actually want.
