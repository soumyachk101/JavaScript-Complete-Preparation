/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q09
   ============================================================= */

// ---- QUESTION ----
// How do arrow functions make a chain of filter, map and reduce readable?

// ---- EXPLANATION ----
// Each array method returns a new array, so calls can be chained and each step
// gets its own tiny arrow callback.
// Read the chain top to bottom as a sentence: keep these, turn them into that,
// fold them into one value.
// Arrows keep every step to one line, which is what makes the chain scannable in
// the first place.
// The trap: each step allocates a new array, and a chain longer than three or
// four steps is usually clearer as a named intermediate variable.

// ---- CODE ----
const orders = [
  { product: "keyboard", quantity: 2, unitPrice: 45, shipped: true },
  { product: "monitor", quantity: 1, unitPrice: 220, shipped: false },
  { product: "mouse", quantity: 4, unitPrice: 15, shipped: true },
];

const shippedRevenue = orders
  .filter((order) => order.shipped)
  .map((order) => order.quantity * order.unitPrice)
  .reduce((sum, lineTotal) => sum + lineTotal, 0);

const shippedNames = orders
  .filter((order) => order.shipped)
  .map((order) => order.product.toUpperCase());

console.log("shipped products:", shippedNames);
console.log("shipped revenue :", shippedRevenue);
console.log("pending products:", orders.filter((order) => !order.shipped).map((order) => order.product));

// ---- OUTPUT ----
// shipped products: [ 'KEYBOARD', 'MOUSE' ]
// shipped revenue : 150
// pending products: [ 'monitor' ]

// ---- ANSWER ----
// Give every link in the chain its own one-line arrow so the pipeline reads as
// filter -> map -> reduce.
