/* =============================================================
   07-Arrays / 05-reduce / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you calculate a shopping cart total where each item has a price and quantity?

// ---- EXPLANATION ----
// For each item, we compute price * quantity and add it to the accumulator.
// This is exactly where reduce() is genuinely cleaner than map+sum, since it's done in one pass.
// With an initial value of 0, even an empty cart gives a total of 0, no crash.
// Trap: if price is a string ("250"), the + operator will do string concatenation - use Number().

// ---- CODE ----
const cartItems = [
  { name: "Rice", price: 250, quantity: 2 },
  { name: "Dal", price: 140, quantity: 3 },
  { name: "Oil", price: 180, quantity: 1 }
];

const cartTotal = cartItems.reduce(function (runningTotal, currentItem) {
  return runningTotal + currentItem.price * currentItem.quantity;
}, 0);

const totalQuantity = cartItems.reduce(function (runningCount, currentItem) {
  return runningCount + currentItem.quantity;
}, 0);

console.log("cartTotal ->", cartTotal);
console.log("totalQuantity ->", totalQuantity);

// ---- OUTPUT ----
// cartTotal -> 1100
// totalQuantity -> 6

// ---- ANSWER ----
// Cart total = summing price * quantity in reduce(), starting with an initial value of 0.
