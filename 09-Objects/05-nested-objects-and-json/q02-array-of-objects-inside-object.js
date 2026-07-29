/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you reach a value when objects and arrays are nested inside each other?

// ---- EXPLANATION ----
// Nesting mixes both shapes: an object holds an array, and that array holds
// more objects. You switch notation as you walk down — dots for object keys,
// square brackets with an index for array positions.
// Real-world use: an order with a list of items, each item its own object.
// The common trap: an index that does not exist gives undefined, and then the
// next dot after it throws a TypeError.

// ---- CODE ----
const customerOrder = {
  orderId: "ORD-1001",
  items: [
    { productName: "Keyboard", quantity: 1, unitPrice: 1200 },
    { productName: "Mouse", quantity: 2, unitPrice: 450 },
  ],
};

console.log("how many items =", customerOrder.items.length);
console.log("first product name =", customerOrder.items[0].productName);
console.log("second product quantity =", customerOrder.items[1].quantity);

const orderTotal = customerOrder.items.reduce(
  (runningTotal, currentItem) => runningTotal + currentItem.quantity * currentItem.unitPrice,
  0
);
console.log("order total =", orderTotal);

console.log("index 5 does not exist =", customerOrder.items[5]);

// ---- OUTPUT ----
// how many items = 2
// first product name = Keyboard
// second product quantity = 2
// order total = 2100
// index 5 does not exist = undefined

// ---- ANSWER ----
// Mix the notations: dots for object keys and [index] for array positions,
// for example customerOrder.items[0].productName.
