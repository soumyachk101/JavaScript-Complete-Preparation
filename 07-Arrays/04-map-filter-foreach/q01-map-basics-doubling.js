/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you use map() to create a new array where every price is doubled?

// ---- BEKKHA (Bangla) ----
// map() protita element-er upor callback chalay ar callback ja return kore
// seta diye ekta NOTUN array banay. Original array-e kono hat porhe na.
// Length always same thake -> jodi 4 ta item dao, 4 ta item-i pabe.
// Mone rakhbe: map mane "transform", filter mane "select".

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

// ---- UTTOR (short answer) ----
// map() transform kore notun array banay, original array unchanged thake.
