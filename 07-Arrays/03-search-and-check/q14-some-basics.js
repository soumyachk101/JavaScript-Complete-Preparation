/* =============================================================
   07-Arrays / 03-search-and-check / Q14
   ============================================================= */

// ---- QUESTION ----
// Use some() to check whether at least one item in a shopping cart is out of stock,
// and show that some() stops scanning as soon as it finds a match.

// ---- EXPLANATION ----
// some() returns true if AT LEAST ONE element passes the predicate, otherwise false.
// It stops as soon as it finds the first true - it doesn't visit the remaining elements (short-circuit).
// This directly answers "does at least one exist?" type questions, without worrying about indexes.
// Trap: some() always returns a boolean, not the element - if you need the element, use find().
// Another trap: if the predicate doesn't return anything, it returns undefined, meaning always false.

// ---- CODE ----
const cartItems = [
  { name: "notebook", inStock: true },
  { name: "pencil", inStock: true },
  { name: "eraser", inStock: false },
  { name: "marker", inStock: true },
];

console.log("Step 1 - cart size:", cartItems.length);

const hasOutOfStockItem = cartItems.some((item) => item.inStock === false);
console.log("Step 2 - any out of stock item?", hasOutOfStockItem);

const hasFreeItem = cartItems.some((item) => item.price === 0);
console.log("Step 3 - any free item?", hasFreeItem);

let inspectedCount = 0;
const foundStockedItem = cartItems.some((item) => {
  inspectedCount = inspectedCount + 1;
  return item.inStock === true;
});
console.log("Step 4 - any stocked item?", foundStockedItem);
console.log("Step 5 - items inspected before stopping:", inspectedCount);

let fullScanCount = 0;
cartItems.some((item) => {
  fullScanCount = fullScanCount + 1;
  return item.name === "nothing";
});
console.log("Step 6 - items inspected when nothing matches:", fullScanCount);

const outOfStockItem = cartItems.find((item) => item.inStock === false);
console.log("Step 7 - some() gives boolean:", hasOutOfStockItem);
console.log("Step 8 - find() gives the element:", outOfStockItem.name);

// ---- OUTPUT ----
// Step 1 - cart size: 4
// Step 2 - any out of stock item? true
// Step 3 - any free item? false
// Step 4 - any stocked item? true
// Step 5 - items inspected before stopping: 1
// Step 6 - items inspected when nothing matches: 4
// Step 7 - some() gives boolean: true
// Step 8 - find() gives the element: eraser

// ---- ANSWER ----
// some() returns true if at least one element matches the condition, and stops right away.
// Use some() when you need a boolean, use find() when you need the element.
