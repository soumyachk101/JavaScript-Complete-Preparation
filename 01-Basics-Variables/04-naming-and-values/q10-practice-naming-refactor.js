/* =============================================================
   01-Basics-Variables / 04-naming-and-values / Q10  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Refactor this unreadable snippet into clear code:
//   let a = 2500; let b = 0.18; let c = 200; let d = a + a * b - c;
// Use const where nothing changes, name the values properly, and print a
// readable bill with a template literal.

// ---- EXPLANATION ----
// Three things to fix: names that carry meaning, const for values that never
// change, and output a human can read.
// Notice the fixed business rule (the tax rate) becomes an UPPER_SNAKE_CASE
// constant, while the computed total stays camelCase.

// ---- CODE ----
// Before:
let a = 2500;
let b = 0.18;
let c = 200;
let d = a + a * b - c;
console.log("before:", d);

// After:
const GST_RATE = 0.18;
const itemPrice = 2500;
const discountAmount = 200;

const taxAmount = itemPrice * GST_RATE;
const payableAmount = itemPrice + taxAmount - discountAmount;

console.log(`Item     : ${itemPrice}`);
console.log(`GST 18%  : ${taxAmount}`);
console.log(`Discount : -${discountAmount}`);
console.log(`Payable  : ${payableAmount}`);

// ---- OUTPUT ----
// before: 2750
// Item     : 2500
// GST 18%  : 450
// Discount : -200
// Payable  : 2750

// ---- ANSWER ----
// Same maths, but named constants and a template literal turn it into code
// you can read without decoding.
