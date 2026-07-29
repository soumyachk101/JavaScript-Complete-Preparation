/* =============================================================
   04-Conditionals / 04-ternary-operator / Q02
   ============================================================= */

// ---- QUESTION ----
// How does a ternary operator compare with a plain if / else block when both
// solve the same problem?

// ---- BEKKHA (Bangla) ----
// if / else holo statement, ternary holo expression.
// Choto ek-line decision-e ternary porishkar lage, kom code.
// Kintu branch-er bhitore onek kaj thakle if / else-i better.
// Mone rakho: dutoi same logic, sudhu likhar style alada.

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

console.log("dutoi same?", shippingLabelIfElse === shippingLabelTernary);

// ---- OUTPUT ----
// totalPrice = 1200
// if/else result   -> free shipping
// ternary result   -> free shipping
// dutoi same? true

// ---- UTTOR (short answer) ----
// Choto decision-e ternary chhoto ar porishkar, boro kaj hole if / else use koro.
// Logic ek-i, sudhu expression bonam statement.
