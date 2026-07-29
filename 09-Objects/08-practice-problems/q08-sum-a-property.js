/* =============================================================
   09-Objects / 08-practice-problems / Q08
   ============================================================= */

// ---- QUESTION ----
// Write a function that sums one numeric property across an array of objects.

// ---- EXPLANATION ----
// reduce with a starting value of 0 adds the chosen property of every item.
// The trap is leaving out the initial value: on an empty array reduce then
// throws "Reduce of empty array with no initial value".
// A second trap is a missing property — undefined turns the running total into
// NaN, so a fallback of 0 keeps the sum safe.

// ---- CODE ----
function sumProperty(itemList, keyName) {
  return itemList.reduce((runningTotal, currentItem) => runningTotal + (currentItem[keyName] ?? 0), 0);
}

const orderList = [
  { orderId: 1, amount: 250 },
  { orderId: 2, amount: 100 },
  { orderId: 3 },
];

console.log("amounts =", orderList.map((currentOrder) => currentOrder.amount));
console.log("total amount =", sumProperty(orderList, "amount"));
console.log("total on empty list =", sumProperty([], "amount"));
console.log("without the ?? fallback =", orderList.reduce((total, item) => total + item.amount, 0));

// ---- OUTPUT ----
// amounts = [ 250, 100, undefined ]
// total amount = 350
// total on empty list = 0
// without the ?? fallback = NaN

// ---- ANSWER ----
// reduce with an initial 0 and a ?? 0 fallback sums the property safely, even for empty or incomplete data.
