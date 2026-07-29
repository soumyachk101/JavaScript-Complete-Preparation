/* =============================================================
   07-Arrays / 08-practice-problems / Q14
   ============================================================= */

// ---- QUESTION ----
// A cart is an array of { name, price, quantity }. Compute the subtotal
// (price times quantity for every line), add an 18 percent tax, and return the
// total rounded to 2 decimal places. Why is that final rounding not optional?

// ---- EXPLANATION ----
// JavaScript numbers are IEEE-754 doubles, stored in binary. Values like 0.1 and
// 19.99 have no exact binary form, exactly as 1/3 has no exact decimal form.
// So each multiplication and addition carries a tiny representation error, and by
// the time you add tax the total can read 129.65000000000003 - correct to fifteen
// digits, and completely unacceptable on an invoice.
// toFixed(2) formats to two decimals and returns a STRING, so wrap it in Number()
// if you want a number back. Rounding is the last step, never a middle one, or you
// compound the rounding error line by line.
// For real money, the safest approach is to keep amounts in paise or cents as
// integers and only divide when displaying.

// ---- CODE ----
const cart = [
  { name: "notebook", price: 19.99, quantity: 3 },
  { name: "pen", price: 4.5, quantity: 4 },
  { name: "eraser", price: 2.75, quantity: 2 }
];

const TAX_RATE = 0.18;

const subtotal = cart.reduce(function (runningTotal, currentLine) {
  return runningTotal + currentLine.price * currentLine.quantity;
}, 0);

console.log("Step 1 - cart lines ->", cart.length);
cart.forEach(function (currentLine) {
  console.log("Step 2 - " + currentLine.name + " ->", currentLine.quantity, "x", currentLine.price, "=", currentLine.price * currentLine.quantity);
});

console.log("Step 3 - raw subtotal ->", subtotal);

const taxAmount = subtotal * TAX_RATE;
const rawTotal = subtotal + taxAmount;
console.log("Step 4 - raw tax at 18 percent ->", taxAmount);
console.log("Step 5 - raw total, note the trailing digits ->", rawTotal);

const finalTotal = Number(rawTotal.toFixed(2));
console.log("Step 6 - rounded total ->", finalTotal);
console.log("Step 7 - toFixed returns a string ->", typeof rawTotal.toFixed(2), "and Number() gives ->", typeof finalTotal);

// The underlying reason, in one line:
console.log("Step 8 - 0.1 + 0.2 ->", 0.1 + 0.2);
console.log("Step 9 - 0.1 + 0.2 === 0.3 ->", 0.1 + 0.2 === 0.3);

// The integer-paise approach that avoids the problem entirely:
const totalInPaise = cart.reduce(function (runningPaise, currentLine) {
  return runningPaise + Math.round(currentLine.price * 100) * currentLine.quantity;
}, 0);
const totalWithTaxInPaise = Math.round(totalInPaise * (1 + TAX_RATE));
console.log("Step 10 - subtotal in paise ->", totalInPaise);
console.log("Step 11 - total in paise with tax ->", totalWithTaxInPaise, "-> rupees ->", totalWithTaxInPaise / 100);

// An empty cart must total zero, not NaN - reduce's initial value of 0 handles it:
console.log("Step 12 - empty cart subtotal ->", [].reduce(function (runningTotal, currentLine) {
  return runningTotal + currentLine.price * currentLine.quantity;
}, 0));

// ---- OUTPUT ----
// Step 1 - cart lines -> 3
// Step 2 - notebook -> 3 x 19.99 = 59.97
// Step 2 - pen -> 4 x 4.5 = 18
// Step 2 - eraser -> 2 x 2.75 = 5.5
// Step 3 - raw subtotal -> 83.47
// Step 4 - raw tax at 18 percent -> 15.0246
// Step 5 - raw total, note the trailing digits -> 98.49459999999999
// Step 6 - rounded total -> 98.49
// Step 7 - toFixed returns a string -> string and Number() gives -> number
// Step 8 - 0.1 + 0.2 -> 0.30000000000000004
// Step 9 - 0.1 + 0.2 === 0.3 -> false
// Step 10 - subtotal in paise -> 8347
// Step 11 - total in paise with tax -> 9849 -> rupees -> 98.49
// Step 12 - empty cart subtotal -> 0

// ---- ANSWER ----
// reduce the line totals, multiply by (1 + taxRate), then round once at the end
// with Number(total.toFixed(2)) - binary floating point leaves stray digits otherwise.
