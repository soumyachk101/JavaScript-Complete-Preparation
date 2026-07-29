/* =============================================================
   05-Loops / 07-array-loop-methods / Q25
   ============================================================= */

// ---- QUESTION ----
// Practice: from a product list, print total stock value, out-of-stock
// names, whether every item has a price, and the first cheap item.

// ---- BEKKHA (Bangla) ----
// Ekhane sob method ek shathe practice hocche. Mone rakho kon method kon
// SHAPE dey: reduce -> ekta number, filter+map -> array, every -> boolean,
// find -> ekta object ba undefined. Sothik shape choose korte parle code
// nijei porishkar hoye jay.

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
console.log("Sob product-er price ache?", hasPriceEverywhere);
console.log("Prothom sosta product:", firstCheapProduct.productName);

// ---- OUTPUT ----
// Total stock value: 3400
// Out of stock: [ 'Bag', 'Cap' ]
// Sob product-er price ache? true
// Prothom sosta product: Pen

// ---- UTTOR (short answer) ----
// Method beche nao result-er SHAPE dekhe: number -> reduce, array -> filter/map,
// boolean -> some/every, ekta item -> find.
