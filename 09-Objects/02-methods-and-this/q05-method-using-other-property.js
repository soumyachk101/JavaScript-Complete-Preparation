/* =============================================================
   09-Objects / 02-methods-and-this / Q05
   ============================================================= */

// ---- QUESTION ----
// How can one method call another method of the same object?

// ---- EXPLANATION ----
// To call another method from inside a method, write this.otherMethod().
// Writing just otherMethod() makes JS look for it in the global scope and
// throw a ReferenceError.
// Adding this. means "take it from inside this object".
// This way, a big task can be broken up into smaller methods.

// ---- CODE ----
const invoiceBuilder = {
  itemPrices: [100, 250, 50],
  subtotal() {
    return this.itemPrices.reduce((runningSum, price) => runningSum + price, 0);
  },
  taxAmount() {
    return this.subtotal() * 0.1;
  },
  grandTotal() {
    return this.subtotal() + this.taxAmount();
  },
};

console.log("subtotal =", invoiceBuilder.subtotal());
console.log("tax =", invoiceBuilder.taxAmount());
console.log("grand total =", invoiceBuilder.grandTotal());

// ---- OUTPUT ----
// subtotal = 400
// tax = 40
// grand total = 440

// ---- ANSWER ----
// To call another method from inside one, write this.methodName().
