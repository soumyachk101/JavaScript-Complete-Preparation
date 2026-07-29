/* =============================================================
   07-Arrays / 03-search-and-check / Q14
   ============================================================= */

// ---- QUESTION ----
// Use some() to check whether at least one item in a shopping cart is out of stock,
// and show that some() stops scanning as soon as it finds a match.

// ---- BEKKHA (Bangla) ----
// some() true dey jodi KOM POKKHE EKTA element predicate pass kore, nahole false.
// Prothom true paowa matroi thame - baki element gulo ar visit kore na (short-circuit).
// Eta "kono ekta ache ki?" ei rokom prosno-r direct uttor, index niye matha ghamate hoy na.
// Trap: some() sob somoy boolean dey, element dey na - element chaile find() lagbe.
// Aro trap: predicate theke return na korle undefined return hoy, mane sob somoy false.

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

// ---- UTTOR (short answer) ----
// some() true dey jodi kom pokkhe ekta element condition meets kore, ar sathe sathe thame.
// Boolean dorkar hole some(), element dorkar hole find() use korte hobe.
