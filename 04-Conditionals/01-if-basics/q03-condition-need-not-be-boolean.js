/* =============================================================
   04-Conditionals / 01-if-basics / Q03
   ============================================================= */

// ---- QUESTION ----
// Does the condition inside an `if` have to be a real boolean value?
// What happens when you pass a string or a number instead?

// ---- EXPLANATION ----
// No, the condition doesn't have to be a boolean. JS converts the value to a
// boolean itself - this is called coercion.
// A value that converts to true is called truthy, one that converts to false
// is called falsy.
// The falsy list is short: false, 0, -0, "", null, undefined, NaN, 0n. Everything
// else is truthy.
// Use `Boolean(value)` to see with your own eyes which is which.

// ---- CODE ----
const userName = "Soumya";
const emptyName = "";
const itemCount = 0;
const stockCount = 7;

console.log("Boolean(userName) =", Boolean(userName));
console.log("Boolean(emptyName) =", Boolean(emptyName));
console.log("Boolean(itemCount) =", Boolean(itemCount));
console.log("Boolean(stockCount) =", Boolean(stockCount));

if (userName) {
  console.log("userName is truthy -> block ran");
}

if (emptyName) {
  console.log("This line won't print, an empty string is falsy");
}

if (itemCount) {
  console.log("This line won't print either, 0 is falsy");
}

if (stockCount) {
  console.log("stockCount is truthy -> stock is available");
}

// ---- OUTPUT ----
// Boolean(userName) = true
// Boolean(emptyName) = false
// Boolean(itemCount) = false
// Boolean(stockCount) = true
// userName is truthy -> block ran
// stockCount is truthy -> stock is available

// ---- ANSWER ----
// A condition doesn't need to be a boolean, JS coerces it and checks truthy/falsy.
// "" and 0 are falsy, so their if blocks don't run.
