/* =============================================================
   09-Objects / 08-practice-problems / Q21
   ============================================================= */

// ---- QUESTION ----
// Extend the cart total to apply a percentage discount and then a tax rate, returning a summary object.

// ---- EXPLANATION ----
// Build the summary in stages: subtotal, then discount, then tax on the
// discounted amount — order matters, and applying tax before the discount
// gives a different number.
// Returning an object instead of one number lets the caller show the breakdown
// on the invoice.
// Rounding each stage keeps the printed lines consistent with the final total.

// ---- CODE ----
const roundToPaise = (amountValue) => Math.round(amountValue * 100) / 100;

function buildInvoice(cartItems, discountPercent, taxPercent) {
  const subtotal = cartItems.reduce(
    (runningTotal, currentItem) => runningTotal + currentItem.price * currentItem.quantity,
    0
  );
  const discountAmount = roundToPaise((subtotal * discountPercent) / 100);
  const taxableAmount = subtotal - discountAmount;
  const taxAmount = roundToPaise((taxableAmount * taxPercent) / 100);
  return {
    subtotal: roundToPaise(subtotal),
    discountAmount,
    taxAmount,
    grandTotal: roundToPaise(taxableAmount + taxAmount),
  };
}

const shoppingCart = [
  { productName: "Keyboard", price: 1200, quantity: 1 },
  { productName: "Mouse", price: 450, quantity: 2 },
];

const invoiceSummary = buildInvoice(shoppingCart, 10, 18);

console.log("subtotal =", invoiceSummary.subtotal);
console.log("discount =", invoiceSummary.discountAmount);
console.log("tax =", invoiceSummary.taxAmount);
console.log("grand total =", invoiceSummary.grandTotal);
console.log("full summary =", invoiceSummary);

// ---- OUTPUT ----
// subtotal = 2100
// discount = 210
// tax = 340.2
// grand total = 2230.2
// full summary = {
//   subtotal: 2100,
//   discountAmount: 210,
//   taxAmount: 340.2,
//   grandTotal: 2230.2
// }

// ---- ANSWER ----
// Compute subtotal -> discount -> tax on the discounted amount, and return the breakdown as an object.
