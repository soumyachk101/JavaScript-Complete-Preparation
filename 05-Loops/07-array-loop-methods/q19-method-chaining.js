/* =============================================================
   05-Loops / 07-array-loop-methods / Q19
   ============================================================= */

// ---- QUESTION ----
// How does chaining filter -> map -> reduce work, and what is the cost?

// ---- EXPLANATION ----
// Each method returns a new array, so you can chain them one after another
// with dots — reads like a story. Cost: each step loops over the whole
// array once, so 3 chained calls = 3 loops + 2 temporary arrays. Not a
// problem for small data. Put filter first, so later steps have fewer
// elements to loop over.

// ---- CODE ----
const orderList = [
  { orderId: 1, amountTaka: 500, isPaid: true },
  { orderId: 2, amountTaka: 900, isPaid: false },
  { orderId: 3, amountTaka: 300, isPaid: true },
];

const paidTotalTaka = orderList
  .filter((currentOrder) => currentOrder.isPaid)
  .map((currentOrder) => currentOrder.amountTaka)
  .reduce((runningTotal, currentAmount) => runningTotal + currentAmount, 0);

console.log("paid orders count:", orderList.filter((currentOrder) => currentOrder.isPaid).length);
console.log("paid total (taka):", paidTotalTaka);

// Doing the same thing in a single pass
const singlePassTotal = orderList.reduce(
  (runningTotal, currentOrder) => (currentOrder.isPaid ? runningTotal + currentOrder.amountTaka : runningTotal),
  0
);
console.log("total in a single pass:", singlePassTotal);

// ---- OUTPUT ----
// paid orders count: 2
// paid total (taka): 800
// total in a single pass: 800

// ---- ANSWER ----
// Chaining is easy to read but loops once per step; put filter first.
