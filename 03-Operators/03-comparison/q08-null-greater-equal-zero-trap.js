/* =============================================================
   03-Operators / 03-comparison / Q08
   ============================================================= */

// ---- QUESTION ----
// Why is null >= 0 true when null == 0 is false?

// ---- EXPLANATION ----
// The two operators use different algorithms.
// == has a special rule: null is only loosely equal to undefined, so null == 0
// short-circuits to false without any numeric conversion.
// >= and > are relational: they convert BOTH sides to numbers, and Number(null)
// is 0. So null >= 0 becomes 0 >= 0, which is true.
// The result is the contradiction "null is not equal to 0, not greater than 0,
// but is greater-than-or-equal to 0". Never let null reach a numeric comparison -
// guard with value == null first.

// ---- CODE ----
console.log("null == 0  :", null == 0);
console.log("null === 0 :", null === 0);
console.log("null > 0   :", null > 0);
console.log("null >= 0  :", null >= 0);
console.log("null < 1   :", null < 1);
console.log("Number(null):", Number(null));

// undefined behaves differently again, because Number(undefined) is NaN.
console.log("undefined >= 0 :", undefined >= 0);
console.log("undefined == 0 :", undefined == 0);
console.log("Number(undefined):", Number(undefined));

// Wrong way: a stock check that treats missing data as in stock.
function hasStockBuggy(stockCount) {
  return stockCount >= 0;
}
console.log("hasStockBuggy(null)     :", hasStockBuggy(null));
console.log("hasStockBuggy(undefined):", hasStockBuggy(undefined));

// Right way: reject missing values before comparing.
function hasStockSafe(stockCount) {
  if (stockCount == null) return false;
  return Number.isFinite(stockCount) && stockCount >= 0;
}
console.log("hasStockSafe(null)      :", hasStockSafe(null));
console.log("hasStockSafe(0)         :", hasStockSafe(0));
console.log("hasStockSafe(5)         :", hasStockSafe(5));

// ---- OUTPUT ----
// null == 0  : false
// null === 0 : false
// null > 0   : false
// null >= 0  : true
// null < 1   : true
// Number(null): 0
// undefined >= 0 : false
// undefined == 0 : false
// Number(undefined): NaN
// hasStockBuggy(null)     : true
// hasStockBuggy(undefined): false
// hasStockSafe(null)      : false
// hasStockSafe(0)         : true
// hasStockSafe(5)         : true

// ---- ANSWER ----
// Relational operators convert null to 0 while == does not, so null >= 0 is true
// and null == 0 is false; guard with value == null.
