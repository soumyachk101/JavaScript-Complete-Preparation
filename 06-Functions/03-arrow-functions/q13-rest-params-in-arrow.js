/* =============================================================
   06-Functions / 03-arrow-functions / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you collect a variable number of arguments in an arrow function using rest parameters?

// ---- BEKKHA (Bangla) ----
// Jehetu arrow function e `arguments` kaj kore na, tar bodole rest parameter `...name` use koro.
// Rest parameter ekta ASHOL array dey, tai map/filter/reduce shorasori chalano jay.
// `arguments` chilo array-like object -- tate array method chilo na, convert korte hoto.
// Common bug: rest param ke majhkhane rakha -- `(...items, taxRate)` SyntaxError,
// rest param shob shomoy shesh e thakte hobe.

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

// ---- UTTOR (short answer) ----
// Arrow function e `arguments` er bodle rest parameter `...name` use koro.
// Rest param sotti array dey ar seta shob shomoy parameter list er shesh e boshe.
