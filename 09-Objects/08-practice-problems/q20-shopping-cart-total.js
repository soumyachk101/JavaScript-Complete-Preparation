/* =============================================================
   09-Objects / 08-practice-problems / Q20
   ============================================================= */

// ---- QUESTION ----
// Write a function that returns the total price of a shopping cart of items with a price and a quantity.

// ---- EXPLANATION ----
// Multiply price by quantity for each line and add them up with reduce.
// The trap is a missing quantity: undefined times a number is NaN and the
// whole total silently becomes NaN, so default the quantity to 1.
// Money in floating point also drifts (0.1 + 0.2), so round the final total or
// keep amounts in the smallest currency unit.

// ---- CODE ----
function cartTotal(cartItems) {
  const rawTotal = cartItems.reduce(
    (runningTotal, currentItem) => runningTotal + currentItem.price * (currentItem.quantity ?? 1),
    0
  );
  return Math.round(rawTotal * 100) / 100;
}

const shoppingCart = [
  { productName: "Pen", price: 20.5, quantity: 3 },
  { productName: "Notebook", price: 60, quantity: 2 },
  { productName: "Eraser", price: 5.25 },
];

for (const currentItem of shoppingCart) {
  console.log(currentItem.productName, "line total =", currentItem.price * (currentItem.quantity ?? 1));
}
console.log("cart total =", cartTotal(shoppingCart));
console.log("item count =", shoppingCart.reduce((total, item) => total + (item.quantity ?? 1), 0));
console.log("float drift example =", 0.1 + 0.2);

// ---- OUTPUT ----
// Pen line total = 61.5
// Notebook line total = 120
// Eraser line total = 5.25
// cart total = 186.75
// item count = 6
// float drift example = 0.30000000000000004

// ---- ANSWER ----
// reduce over price * quantity with a quantity default of 1, and round the result to avoid float drift.
