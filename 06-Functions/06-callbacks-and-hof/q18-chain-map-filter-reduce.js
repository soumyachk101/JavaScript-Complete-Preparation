/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you chain filter, map and reduce together to answer a real question about a list of products?

// ---- BEKKHA (Bangla) ----
// Chain er niyom: age filter (kom data rakho), tarpor map (shape bodlao), sesh e reduce (ek value).
// Protita method notun array dey, tai . diye lagiye deoa jay - original array change hoy na.
// Keno ei order: age filter korle map ke kom element er upor kaj korte hoy - faster.
// Common bug: filter er age map kora, ba reduce er por . diye map kora - reduce to array
// return kore na, tai "reduceResult.map is not a function" error ase.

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
// __OUTPUT__

// ---- UTTOR (short answer) ----
// filter -> map -> reduce order e chain koro: chhanto, bodlao, tarpor ek value banao.
// reduce er por r chain kora jay na jodi na seta array return kore.
