/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q16
   ============================================================= */

// ---- QUESTION ----
// When should you use find() instead of filter(), and what do they return?

// ---- EXPLANATION ----
// filter() gives an ARRAY of ALL matches; find() gives the ELEMENT of the FIRST match.
// If you're looking for one specific thing (like a user by id) -> use find().
// find() returns undefined if not found, filter() returns an empty array if not found.
// Trap: writing filter()[0] would technically work, but find() is faster and clearer.

// ---- CODE ----
const orderList = [
  { orderId: 101, city: "Kolkata" },
  { orderId: 102, city: "Delhi" },
  { orderId: 103, city: "Kolkata" }
];

const kolkataOrders = orderList.filter(function (currentOrder) {
  return currentOrder.city === "Kolkata";
});
const firstKolkataOrder = orderList.find(function (currentOrder) {
  return currentOrder.city === "Kolkata";
});
const missingOrder = orderList.find(function (currentOrder) {
  return currentOrder.city === "Chennai";
});

console.log("filter result ->", kolkataOrders);
console.log("find result ->", firstKolkataOrder);
console.log("find when not found ->", missingOrder);

// ---- OUTPUT ----
// filter result -> [
//   { orderId: 101, city: 'Kolkata' },
//   { orderId: 103, city: 'Kolkata' }
// ]
// find result -> { orderId: 101, city: 'Kolkata' }
// find when not found -> undefined

// ---- ANSWER ----
// filter() gives an array of all matches, find() gives the first element or undefined.
