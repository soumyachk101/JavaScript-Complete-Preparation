/* =============================================================
   07-Arrays / 05-reduce / Q01
   ============================================================= */

// ---- QUESTION ----
// What arguments does the reduce() callback receive on each step?

// ---- BEKKHA (Bangla) ----
// reduce()-er callback pay (accumulator, currentValue, index, wholeArray).
// Accumulator holo "ekhon porjonto joma hoye thaka" value - protibar update hoy.
// Jeta return korbe seta-i porer step-er accumulator hobe - ei chain-ta-i asol.
// Sesh step-er return value-i reduce()-er final result.

// ---- CODE ----
const priceList = [10, 20, 30];

const finalTotal = priceList.reduce(function (runningTotal, currentPrice, currentIndex) {
  console.log("index", currentIndex, "| runningTotal ->", runningTotal, "| currentPrice ->", currentPrice);
  return runningTotal + currentPrice;
}, 0);

console.log("finalTotal ->", finalTotal);

// ---- OUTPUT ----
// index 0 | runningTotal -> 0 | currentPrice -> 10
// index 1 | runningTotal -> 10 | currentPrice -> 20
// index 2 | runningTotal -> 30 | currentPrice -> 30
// finalTotal -> 60

// ---- UTTOR (short answer) ----
// Callback pay (accumulator, currentValue, index, array); return value porer accumulator hoy.
