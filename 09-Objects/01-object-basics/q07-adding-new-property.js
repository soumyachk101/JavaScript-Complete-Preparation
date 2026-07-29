/* =============================================================
   09-Objects / 01-object-basics / Q07
   ============================================================= */

// ---- QUESTION ----
// How do you add a brand-new property to an object after it has been created?

// ---- EXPLANATION ----
// Just assigning to a key — if it doesn't already exist — makes JS create a new property.
// There's no separate "add" method needed. Both dot and bracket work.
// A new property gets added at the end (in insertion order, for string keys).
// You can also add a property to an object declared with const, because the object itself is mutable.

// ---- CODE ----
const orderSummary = {
  orderId: "ORD-1001",
  total: 1200,
};

orderSummary.customerName = "Soumya";
orderSummary["couponCode"] = "SAVE10";

console.log("new object =", orderSummary);
console.log("number of keys now =", Object.keys(orderSummary).length);

// ---- OUTPUT ----
// new object = {
//   orderId: 'ORD-1001',
//   total: 1200,
//   customerName: 'Soumya',
//   couponCode: 'SAVE10'
// }
// number of keys now = 4

// ---- ANSWER ----
// Assigning to a new key creates the property; this works even on a const object.
