/* =============================================================
   02-DataTypes / 01-types-overview / Q05
   ============================================================= */

// ---- QUESTION ----
// Why does typeof null return "object"?

// ---- EXPLANATION ----
// It is a bug from the first version of JavaScript in 1995: null was stored
// with a type tag of zero, the same tag objects used. Fixing it would break
// too much existing code on the web, so it stays forever.
// Practical effect: typeof alone cannot tell you "this is an object" - you
// must exclude null yourself.

// ---- CODE ----
const emptyValue = null;
console.log("typeof null:", typeof emptyValue);

// Wrong check - null slips through:
function isObjectNaive(value) {
  return typeof value === "object";
}
console.log("naive check on null:", isObjectNaive(null));

// Correct check:
function isRealObject(value) {
  return typeof value === "object" && value !== null;
}
console.log("correct check on null:", isRealObject(null));
console.log("correct check on object:", isRealObject({ a: 1 }));

// ---- OUTPUT ----
// typeof null: object
// naive check on null: true
// correct check on null: false
// correct check on object: true

// ---- ANSWER ----
// A 1995 implementation bug kept for backwards compatibility - always add
// `value !== null` to an object check.
