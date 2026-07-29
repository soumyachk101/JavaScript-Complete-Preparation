/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you chain filter, map and reduce together to answer a real question about a list of products?

// ---- EXPLANATION ----
// Chaining rule: filter first (keep less data), then map (change the shape), finally reduce (into one value).
// Each method gives a new array, so they can be chained with a dot - the original array doesn't change.
// Why this order: filtering first means map works on fewer elements - faster.
// Common bug: mapping before filtering, or chaining .map after reduce - reduce
// doesn't return an array, so a "reduceResult.map is not a function" error appears.

// ---- CODE ----
const productList = [
  { productName: "laptop", price: 60000, inStock: true },
  { productName: "mouse", price: 800, inStock: true },
  { productName: "monitor", price: 12000, inStock: false },
  { productName: "keyboard", price: 2500, inStock: true },
  { productName: "printer", price: 15000, inStock: false }
];

const inStockTotal = productList
  .filter((singleProduct) => singleProduct.inStock)
  .map((singleProduct) => singleProduct.price)
  .reduce((runningTotal, singlePrice) => runningTotal + singlePrice, 0);
console.log("total price of in-stock products:", inStockTotal);

const expensiveNameList = productList
  .filter((singleProduct) => singleProduct.price > 2000)
  .map((singleProduct) => singleProduct.productName.toUpperCase());
console.log("expensive product names:", expensiveNameList);

const discountedTotal = productList
  .filter((singleProduct) => singleProduct.inStock)
  .map((singleProduct) => ({ productName: singleProduct.productName, finalPrice: singleProduct.price * 0.9 }))
  .reduce((runningTotal, singleProduct) => runningTotal + singleProduct.finalPrice, 0);
console.log("in-stock total after 10 percent discount:", discountedTotal);

console.log("original productList length is still:", productList.length);

try {
  const brokenChain = productList.reduce((runningTotal, singleProduct) => runningTotal + singleProduct.price, 0).map((x1) => x1);
  console.log(brokenChain);
} catch (caughtError) {
  console.log("caught error:", caughtError.message);
}

// ---- OUTPUT ----
// total price of in-stock products: 63300
// expensive product names: [ 'LAPTOP', 'MONITOR', 'KEYBOARD', 'PRINTER' ]
// in-stock total after 10 percent discount: 56970
// original productList length is still: 5
// caught error: productList.reduce(...).map is not a function

// ---- ANSWER ----
// Chain in the order filter -> map -> reduce: trim, transform, then combine into one value.
// You can't chain further after reduce unless it returns an array.
