/* =============================================================
   04-Conditionals / 04-ternary-operator / Q03
   ============================================================= */

// ---- QUESTION ----
// Why is the ternary called an expression, and what can you do with its result
// that you cannot do with an if statement?

// ---- EXPLANATION ----
// An expression is something that resolves to a value.
// A ternary returns a value, so it can be assigned, passed as an argument, or
// returned. An if statement gives back no value (undefined).
// This is exactly why a ternary can be placed inside a template literal or an object.

// ---- CODE ----
const itemCount = 3;
console.log("itemCount =", itemCount);

// 1. Can be assigned
const stockLabel = itemCount > 0 ? "in stock" : "out of stock";
console.log("assigned  ->", stockLabel);

// 2. Can be passed directly as a function argument
console.log("argument  ->", itemCount > 0 ? "in stock" : "out of stock");

// 3. Can be returned from a function
function describeStock(count) {
  return count > 0 ? "available" : "unavailable";
}
console.log("returned  ->", describeStock(itemCount));
console.log("returned  ->", describeStock(0));

// ---- OUTPUT ----
// itemCount = 3
// assigned  -> in stock
// argument  -> in stock
// returned  -> available
// returned  -> unavailable

// ---- ANSWER ----
// A ternary resolves to a value, so it can be assigned/passed/returned.
// An if statement gives no value, it just performs actions.
