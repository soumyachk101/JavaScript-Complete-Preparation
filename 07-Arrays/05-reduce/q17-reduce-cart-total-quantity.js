/* =============================================================
   07-Arrays / 05-reduce / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you calculate a shopping cart total where each item has a price and quantity?

// ---- BEKKHA (Bangla) ----
// Protita item-er jonno price * quantity ber kore accumulator-e jog kori.
// Ei jayga-tay reduce() sotti-i map+sum-er cheye porishkar, karon ek pass-e hoy.
// Initial value 0 dile khali cart-eo total 0 pabo, crash hobe na.
// Trap: price string hole ("250") + operator string joint kore debe - Number() koro.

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

// ---- UTTOR (short answer) ----
// Cart total = reduce()-e price * quantity jog kora, initial value 0.
