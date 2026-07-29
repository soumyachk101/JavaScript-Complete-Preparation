/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you use reduce to calculate a total sum and to group an array of objects by a key?

// ---- EXPLANATION ----
// reduce isn't just for summing - the accumulator can also be an object or array.
// For group-by, the accumulator is an object, and at each step, a key is checked and pushed into an array.
// Why it's needed: for building reports, category-wise totals - all done in one loop.
// Common bug: forgetting to return the accumulator during group-by - then the
// next step gets undefined and crashes with "Cannot set properties of undefined".
// Using JSON.stringify when printing an object keeps the output on one line.

// ---- CODE ----
const orderList = [
  { orderId: 1, category: "book", amount: 250 },
  { orderId: 2, category: "pen", amount: 40 },
  { orderId: 3, category: "book", amount: 300 },
  { orderId: 4, category: "bag", amount: 700 },
  { orderId: 5, category: "pen", amount: 60 }
];

const totalAmount = orderList.reduce((runningTotal, singleOrder) => runningTotal + singleOrder.amount, 0);
console.log("totalAmount:", totalAmount);

const ordersByCategory = orderList.reduce((groupedOrders, singleOrder) => {
  const categoryKey = singleOrder.category;
  if (!groupedOrders[categoryKey]) {
    groupedOrders[categoryKey] = [];
  }
  groupedOrders[categoryKey].push(singleOrder.orderId);
  return groupedOrders; // must return the accumulator every time
}, {});
console.log("ordersByCategory:", JSON.stringify(ordersByCategory));

const amountByCategory = orderList.reduce((totalsByCategory, singleOrder) => {
  totalsByCategory[singleOrder.category] = (totalsByCategory[singleOrder.category] || 0) + singleOrder.amount;
  return totalsByCategory;
}, {});
console.log("amountByCategory:", JSON.stringify(amountByCategory));

const categoryCount = Object.keys(ordersByCategory).length;
console.log("number of categories:", categoryCount);
console.log("average order amount:", totalAmount / orderList.length);

// ---- OUTPUT ----
// totalAmount: 1350
// ordersByCategory: {"book":[1,3],"pen":[2,5],"bag":[4]}
// amountByCategory: {"book":550,"pen":100,"bag":700}
// number of categories: 3
// average order amount: 270

// ---- ANSWER ----
// reduce can do sums and group-bys too - just make the accumulator an object.
// The accumulator must be returned every step.
