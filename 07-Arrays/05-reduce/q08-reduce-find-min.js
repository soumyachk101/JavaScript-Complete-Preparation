/* =============================================================
   07-Arrays / 05-reduce / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you find the cheapest product price using reduce()?

// ---- EXPLANATION ----
// The opposite of max - we keep the "smallest so far" in the accumulator.
// Again the initial value should be the first element, otherwise you'll get a wrong answer.
// You could also just write Math.min(currentPrice, lowestSoFar) - it does the same thing with even shorter code.
// This approach gives undefined on an empty array, so it's good to check the length first.

// ---- CODE ----
const productPrices = [499, 199, 1299, 89, 250];

const lowestPrice = productPrices.reduce(function (lowestSoFar, currentPrice) {
  return Math.min(lowestSoFar, currentPrice);
}, productPrices[0]);

console.log("productPrices ->", productPrices);
console.log("lowestPrice ->", lowestPrice);

const emptyPrices = [];
const lowestOfEmpty = emptyPrices.length === 0 ? null : emptyPrices.reduce(Math.min);
console.log("if the array is empty ->", lowestOfEmpty);

// ---- OUTPUT ----
// productPrices -> [ 499, 199, 1299, 89, 250 ]
// lowestPrice -> 89
// if the array is empty -> null

// ---- ANSWER ----
// To find the min, update the accumulator using Math.min, with the first element as the initial value.
