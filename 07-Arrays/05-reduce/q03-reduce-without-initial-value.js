/* =============================================================
   07-Arrays / 05-reduce / Q03
   ============================================================= */

// ---- QUESTION ----
// What happens when you call reduce() without giving an initial value?

// ---- BEKKHA (Bangla) ----
// Initial value na dile PROTHOM element-ta-i accumulator hoye jay.
// Loop tokhon index 0 noy, index 1 theke shuru hoy - ekta step kome jay.
// Sum-er khetre answer same ashe, tai bug ta lukiye thake.
// Kintu callback ek bar kom chole - niche index log kore proof dekho.

// ---- CODE ----
const numberList = [5, 10, 15];

const withInitial = numberList.reduce(function (runningTotal, currentNumber, currentIndex) {
  console.log("with initial -> index", currentIndex);
  return runningTotal + currentNumber;
}, 0);

const withoutInitial = numberList.reduce(function (runningTotal, currentNumber, currentIndex) {
  console.log("without initial -> index", currentIndex);
  return runningTotal + currentNumber;
});

console.log("withInitial ->", withInitial, "| withoutInitial ->", withoutInitial);

// ---- OUTPUT ----
// with initial -> index 0
// with initial -> index 1
// with initial -> index 2
// without initial -> index 1
// without initial -> index 2
// withInitial -> 30 | withoutInitial -> 30

// ---- UTTOR (short answer) ----
// Initial value na dile prothom element accumulator hoy ar loop index 1 theke shuru hoy.
