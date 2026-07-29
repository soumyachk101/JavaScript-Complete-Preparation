/* =============================================================
   08-Strings / 03-extract-and-slice / Q04
   ============================================================= */

// ---- QUESTION ----
// What does a negative start index mean in slice?

// ---- EXPLANATION ----
// A negative start means counting from the end. -1 means the last
// character, -3 means the 3rd character from the end.
// Internally, JS computes this as string.length + start.
// This only works with slice, NOT with substring — remember that trap.

// ---- CODE ----
const orderCode = "ORD-2024-991";

console.log("string length ->", orderCode.length);
console.log("slice(-3) ->", orderCode.slice(-3));
console.log("slice(-8) ->", orderCode.slice(-8));
console.log("same as slice(length - 3) ->", orderCode.slice(orderCode.length - 3));

// ---- OUTPUT ----
// string length -> 12
// slice(-3) -> 991
// slice(-8) -> 2024-991
// same as slice(length - 3) -> 991

// ---- ANSWER ----
// A negative start counts from the end; -3 means the last 3 characters.
