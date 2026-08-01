/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q07
   ============================================================= */

// ---- QUESTION ----
// What error does toFixed throw when you ask it for a digit count outside the
// range it supports?

// ---- EXPLANATION ----
// A RangeError means the value had the right type but sat outside the allowed
// range. Number.prototype.toFixed accepts 0 to 100 digits.
// Ask for 101 digits and the argument is a perfectly good number, just too big,
// so it is a RangeError rather than a TypeError.
// The trap is passing a computed digit count from user input without clamping
// it first - clamp with Math.min and Math.max before you call toFixed.

// ---- CODE ----
const cartTotal = 19.5;

console.log("two digits :", cartTotal.toFixed(2));
console.log("zero digits:", cartTotal.toFixed(0));

try {
  cartTotal.toFixed(101);
} catch (error) {
  console.log("101 digits threw:", error.name);
  console.log("constructor     :", error.constructor.name);
}

const requestedDigits = 500;
const safeDigits = Math.min(Math.max(requestedDigits, 0), 100);
console.log("clamped digit count:", safeDigits);
console.log("clamped call length:", cartTotal.toFixed(safeDigits).length);

// ---- OUTPUT ----
// two digits : 19.50
// zero digits: 20
// 101 digits threw: RangeError
// constructor     : RangeError
// clamped digit count: 100
// clamped call length: 103

// ---- ANSWER ----
// toFixed only accepts 0 to 100 digits, and anything outside that range is a
// RangeError, so clamp the digit count before calling it.
