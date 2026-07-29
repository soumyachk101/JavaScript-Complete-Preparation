/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q16
   ============================================================= */

// ---- QUESTION ----
// When should you use find() instead of filter(), and what do they return?

// ---- BEKKHA (Bangla) ----
// filter() SHOB match niye ekta ARRAY dey; find() PROTHOM match-er ELEMENT dey.
// Ekta jinis khujchho (jemon id diye user) -> find() use koro.
// find() na pele undefined dey, filter() na pele khali array dey.
// Trap: filter()[0] likhe kaj cholbe kintu find() faster ar porishkar.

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
console.log("find na pele ->", missingOrder);

// ---- OUTPUT ----
// filter result -> [
//   { orderId: 101, city: 'Kolkata' },
//   { orderId: 103, city: 'Kolkata' }
// ]
// find result -> { orderId: 101, city: 'Kolkata' }
// find na pele -> undefined

// ---- UTTOR (short answer) ----
// filter() shob match-er array dey, find() prothom element ba undefined dey.
