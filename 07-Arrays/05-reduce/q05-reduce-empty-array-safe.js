/* =============================================================
   07-Arrays / 05-reduce / Q05
   ============================================================= */

// ---- QUESTION ----
// How does giving an initial value make reduce() safe on an empty array?

// ---- BEKKHA (Bangla) ----
// Initial value thakle accumulator ready-i thake, kono element lage na.
// Array khali hole callback ek bar-o chole na ar initial value-i return hoy.
// Tai khali cart-e total 0, khali list-e {} - shob natural bhabe ashe.
// Ei ek-ta obhyash bohu production crash bachay.

// ---- CODE ----
const emptyCart = [];
let callbackRunCount = 0;

const safeTotal = emptyCart.reduce(function (runningTotal, currentPrice) {
  callbackRunCount = callbackRunCount + 1;
  return runningTotal + currentPrice;
}, 0);

const safeGrouping = emptyCart.reduce(function (groupedResult, currentItem) {
  return groupedResult;
}, {});

console.log("safeTotal ->", safeTotal);
console.log("callback koto bar cholechhe ->", callbackRunCount);
console.log("safeGrouping ->", safeGrouping);

// ---- OUTPUT ----
// safeTotal -> 0
// callback koto bar cholechhe -> 0
// safeGrouping -> {}

// ---- UTTOR (short answer) ----
// Initial value dile khali array-te callback chole na, initial value-i return hoy.
