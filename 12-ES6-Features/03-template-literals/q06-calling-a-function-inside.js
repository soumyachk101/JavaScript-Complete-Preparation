/* =============================================================
   12-ES6-Features / 03-template-literals / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you call a formatting function from inside a template literal, and
// what happens if you forget the parentheses?

// ---- EXPLANATION ----
// A function call is an expression, so ${formatMoney(total)} runs the function
// while the string is being built and inserts the returned value.
// This keeps formatting logic in one reusable place instead of repeating
// toFixed and padding rules in every message.
// The return value is converted to a string, so returning a number or a boolean
// is fine.
// The trap is writing ${formatMoney} without the parentheses: that inserts the
// function itself, and its string form is its source code.

// ---- CODE ----
function formatRupees(amount) {
  return "Rs " + amount.toFixed(2);
}

const shout = (text) => text.toUpperCase();
const cartTotal = 1234.5;
const customerName = "ada";

console.log(`Total: ${formatRupees(cartTotal)}`);
console.log(`Greeting: ${shout(customerName)}`);
console.log(`Nested call: ${shout(formatRupees(cartTotal))}`);
console.log(`Forgot the parentheses: ${shout}`);

// ---- OUTPUT ----
// Total: Rs 1234.50
// Greeting: ADA
// Nested call: RS 1234.50
// Forgot the parentheses: (text) => text.toUpperCase()

// ---- ANSWER ----
// Write ${fn(arg)} to insert the return value; leaving out the parentheses
// inserts the function's own source text instead.
