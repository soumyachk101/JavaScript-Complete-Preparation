/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you use filter() to keep only the products priced above 100?

// ---- EXPLANATION ----
// filter() runs the callback for every element, and if the callback is true,
// that element is kept in the new array; if false, it's dropped.
// The element itself doesn't change - it's only selected or rejected.
// The output length can be less than or equal to the input length.

// ---- CODE ----
const productPrices = [45, 150, 99, 320, 100];

const costlyProducts = productPrices.filter(function (currentPrice) {
  return currentPrice > 100;
});

console.log("all prices ->", productPrices);
console.log("above 100 ->", costlyProducts);
console.log("how many dropped ->", productPrices.length - costlyProducts.length);

// ---- OUTPUT ----
// all prices -> [ 45, 150, 99, 320, 100 ]
// above 100 -> [ 150, 320 ]
// how many dropped -> 3

// ---- ANSWER ----
// filter() keeps the element if the callback returns true, and drops it if false.
