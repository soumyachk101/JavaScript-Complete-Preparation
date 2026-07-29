/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you use reduce to calculate a total sum and to group an array of objects by a key?

// ---- BEKKHA (Bangla) ----
// reduce sudhu jog korar jonno noy - accumulator ekta object ba array o hote pare.
// Group-by te accumulator ekta object, protita step e key check kore array te push kora hoy.
// Keno dorkar: report banate, category wise total ber korte - ek loop e sob hoye jay.
// Common bug: group-by er somoy accumulator return korte bhule jaoa - tokhon porer step e
// undefined ase ar "Cannot set properties of undefined" crash hoy.
// Object print korar somoy JSON.stringify use korle output ek line e thake.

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
// __OUTPUT__

// ---- UTTOR (short answer) ----
// reduce diye sum o hoy, group-by o hoy - accumulator object banalei chole.
// Protita step e accumulator return korte hobe.
