/* =============================================================
   09-Objects / 02-methods-and-this / Q05
   ============================================================= */

// ---- QUESTION ----
// How can one method call another method of the same object?

// ---- BEKKHA (Bangla) ----
// Ekta method-er bhitor theke onno method call korte hole this.otherMethod() likho.
// Sudhu otherMethod() likhle JS take global scope-e khujbe ar ReferenceError debe.
// this. lagano mane "ei object-er bhitor theke nao".
// Ei bhabe boro kaj chhoto chhoto method-e bhag kore rakha jay.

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
//__AUTO__

// ---- UTTOR (short answer) ----
// Bhitor theke onno method call korte this.methodName() likhte hobe.
