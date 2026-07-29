/* =============================================================
   09-Objects / 03-object-static-methods / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you filter an object and keep only the entries that pass a test?

// ---- EXPLANATION ----
// Objects don't have their own filter method. So build an array with
// entries, run the array's filter, then rebuild the object with fromEntries.
// Destructuring [key, value] in the filter callback makes it easier to read.
// Once you learn this pattern, you can do map/filter/sort on an object.

// ---- CODE ----
const productStock = { pen: 0, book: 12, bag: 3, mouse: 0 };

const inStockOnly = Object.fromEntries(
  Object.entries(productStock).filter(([itemName, quantity]) => quantity > 0)
);
console.log("in stock =", inStockOnly);

const outOfStockNames = Object.entries(productStock)
  .filter(([, quantity]) => quantity === 0)
  .map(([itemName]) => itemName);
console.log("out of stock =", outOfStockNames);

// ---- OUTPUT ----
// in stock = { book: 12, bag: 3 }
// out of stock = [ 'pen', 'mouse' ]

// ---- ANSWER ----
// entries -> filter -> fromEntries: the standard pattern for filtering an object.
