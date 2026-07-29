/* =============================================================
   04-Conditionals / 04-ternary-operator / Q02
   ============================================================= */

// ---- QUESTION ----
// How does a ternary operator compare with a plain if / else block when both
// solve the same problem?

// ---- EXPLANATION ----
// if/else is a statement, a ternary is an expression.
// For a small one-line decision, a ternary looks cleaner with less code.
// But if a branch involves a lot of work, if/else is better.
// Remember: both do the same logic, only the writing style differs.

// ---- CODE ----
const totalPrice = 1200;
console.log("totalPrice =", totalPrice);

// Way 1: if / else
let shippingLabelIfElse;
if (totalPrice >= 1000) {
  shippingLabelIfElse = "free shipping";
} else {
  shippingLabelIfElse = "paid shipping";
}
console.log("if/else result   ->", shippingLabelIfElse);

// Way 2: ternary (same logic, one line)
const shippingLabelTernary = totalPrice >= 1000 ? "free shipping" : "paid shipping";
console.log("ternary result   ->", shippingLabelTernary);

console.log("are both the same?", shippingLabelIfElse === shippingLabelTernary);

// ---- OUTPUT ----
// totalPrice = 1200
// if/else result   -> free shipping
// ternary result   -> free shipping
// are both the same? true

// ---- ANSWER ----
// For small decisions a ternary is short and clean, for bigger work use if/else.
// The logic is identical, only expression vs statement differs.
