/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you use map() to create a new array where every price is doubled?

// ---- EXPLANATION ----
// map() runs the callback on every element, and builds a NEW array from whatever
// the callback returns. The original array is not touched at all.
// The length always stays the same -> if you give it 4 items, you get 4 items back.
// Remember: map means "transform", filter means "select".

// ---- CODE ----
const priceList = [50, 120, 75, 200];
const doubledPriceList = priceList.map(function (currentPrice) {
  return currentPrice * 2;
});

console.log("original priceList ->", priceList);
console.log("doubledPriceList ->", doubledPriceList);
console.log("length same? ->", priceList.length === doubledPriceList.length);

// ---- OUTPUT ----
// original priceList -> [ 50, 120, 75, 200 ]
// doubledPriceList -> [ 100, 240, 150, 400 ]
// length same? -> true

// ---- ANSWER ----
// map() transforms and builds a new array, the original array stays unchanged.
