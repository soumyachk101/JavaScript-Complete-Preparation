/* =============================================================
   07-Arrays / 05-reduce / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you multiply all the numbers in an array together with reduce()?

// ---- BEKKHA (Bangla) ----
// Product-er khetre initial value 1 dite hobe, 0 noy.
// 0 dile shob-kichu 0 diye guno hoye final answer 0 hoye jabe - classic trap.
// 1 holo multiplication-er identity, tai kono khoti kore na.
// Sum-e 0, product-e 1 - ei duita mone rakha jothesto.

// ---- CODE ----
const factorList = [2, 3, 4];

const correctProduct = factorList.reduce(function (runningProduct, currentFactor) {
  return runningProduct * currentFactor;
}, 1);

const buggyProduct = factorList.reduce(function (runningProduct, currentFactor) {
  return runningProduct * currentFactor;
}, 0);

console.log("initial 1 dile ->", correctProduct);
console.log("initial 0 dile ->", buggyProduct);

// ---- OUTPUT ----
// initial 1 dile -> 24
// initial 0 dile -> 0

// ---- UTTOR (short answer) ----
// Product-er initial value 1 hote hobe, 0 dile result always 0 ashbe.
