/* =============================================================
   05-Loops / 07-array-loop-methods / Q25
   ============================================================= */

// ---- QUESTION ----
// Practice: from a product list, print total stock value, out-of-stock
// names, whether every item has a price, and the first cheap item.

// ---- EXPLANATION ----
// This exercises all the methods together. Remember what SHAPE each method
// gives: reduce -> a number, filter+map -> an array, every -> a boolean,
// find -> an object or undefined. Choosing the right shape makes the code
// clear on its own.

// ---- CODE ----
const productList = [
  { productName: "Pen", unitPrice: 10, stockCount: 100 },
  { productName: "Bag", unitPrice: 850, stockCount: 0 },
  { productName: "Book", unitPrice: 120, stockCount: 20 },
  { productName: "Cap", unitPrice: 200, stockCount: 0 },
];

const totalStockValue = productList.reduce(
  (runningTotal, currentProduct) => runningTotal + currentProduct.unitPrice * currentProduct.stockCount,
  0
);

const outOfStockNameList = productList
  .filter((currentProduct) => currentProduct.stockCount === 0)
  .map((currentProduct) => currentProduct.productName);

const hasPriceEverywhere = productList.every((currentProduct) => currentProduct.unitPrice > 0);
const firstCheapProduct = productList.find((currentProduct) => currentProduct.unitPrice < 100);

console.log("Total stock value:", totalStockValue);
console.log("Out of stock:", outOfStockNameList);
console.log("Does every product have a price?", hasPriceEverywhere);
console.log("First cheap product:", firstCheapProduct.productName);

// ---- OUTPUT ----
// Total stock value: 3400
// Out of stock: [ 'Bag', 'Cap' ]
// Does every product have a price? true
// First cheap product: Pen

// ---- ANSWER ----
// Pick the method based on the SHAPE of the result: number -> reduce, array -> filter/map,
// boolean -> some/every, single item -> find.
