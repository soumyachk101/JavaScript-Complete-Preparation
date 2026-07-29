/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q20  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Using const for fixed values and let for changing ones, calculate a bill:
// price 1200, quantity 3, GST 18 percent, and a flat discount of 200.
// Print the breakdown with a template literal.

// ---- EXPLANATION ----
// Decide up front what changes and what does not. The tax rate, unit price,
// quantity and discount are fixed inputs, so const. The running total changes
// as we apply tax and discount, so let.
// toFixed(2) formats money to two decimals, but remember it returns a STRING.

// ---- CODE ----
const unitPrice = 1200;
const quantity = 3;
const gstRate = 0.18;
const flatDiscount = 200;

let runningTotal = unitPrice * quantity;
const subTotal = runningTotal;

const taxAmount = runningTotal * gstRate;
runningTotal += taxAmount;
runningTotal -= flatDiscount;

console.log(`Subtotal : ${subTotal}`);
console.log(`GST 18%  : ${taxAmount.toFixed(2)}`);
console.log(`Discount : -${flatDiscount}`);
console.log(`Payable  : ${runningTotal.toFixed(2)}`);

// ---- OUTPUT ----
// Subtotal : 3600
// GST 18%  : 648.00
// Discount : -200
// Payable  : 4048.00

// ---- ANSWER ----
// Fixed inputs go in const, the accumulating total goes in let, and toFixed(2)
// formats the money (returning a string).
