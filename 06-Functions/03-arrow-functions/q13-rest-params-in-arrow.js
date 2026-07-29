/* =============================================================
   06-Functions / 03-arrow-functions / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you collect a variable number of arguments in an arrow function using rest parameters?

// ---- EXPLANATION ----
// Since `arguments` doesn't work in an arrow function, use a rest parameter `...name` instead.
// A rest parameter gives a REAL array, so map/filter/reduce can be run directly on it.
// `arguments` was an array-like object -- it had no array methods, conversion was needed.
// Common bug: putting the rest param in the middle -- `(...items, taxRate)` is
// a SyntaxError, a rest param must always be last.

// ---- CODE ----
const sumAllPrices = (...priceList) => priceList.reduce((runningTotal, onePrice) => runningTotal + onePrice, 0);
const describeOrder = (customerName, ...itemList) =>
  customerName + " ordered " + itemList.length + " items: " + itemList.join(", ");

console.log("sum of prices:", sumAllPrices(100, 250, 50));
console.log("no arguments sum:", sumAllPrices());
console.log("order description:", describeOrder("Soumya", "pen", "book", "bag"));

const collectedList = ((...anyValues) => anyValues)(1, 2, 3);
console.log("rest gives a real array:", Array.isArray(collectedList), collectedList);

// ---- OUTPUT ----
// sum of prices: 400
// no arguments sum: 0
// order description: Soumya ordered 3 items: pen, book, bag
// rest gives a real array: true [ 1, 2, 3 ]

// ---- ANSWER ----
// Use a rest parameter `...name` instead of `arguments` in arrow functions.
// A rest param gives a real array and must always be placed at the end of the parameter list.
