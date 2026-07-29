/* =============================================================
   07-Arrays / 05-reduce / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you sum an array of numbers using reduce() with an initial value?

// ---- BEKKHA (Bangla) ----
// Second argument-ta holo initial value - sum-er khetre 0 deoa-i niyom.
// Initial value dile accumulator sekhan theke shuru hoy ar loop index 0 theke chole.
// Eta safe, karon khali array hole-o 0 pabo, error hobe na.
// Habit banao: reduce() likhle initial value always dao.

// ---- CODE ----
const billAmounts = [199, 349, 89, 1200];

const grandTotal = billAmounts.reduce(function (runningTotal, currentAmount) {
  return runningTotal + currentAmount;
}, 0);

console.log("billAmounts ->", billAmounts);
console.log("grandTotal ->", grandTotal);

// ---- OUTPUT ----
// billAmounts -> [ 199, 349, 89, 1200 ]
// grandTotal -> 1837

// ---- UTTOR (short answer) ----
// reduce(callback, 0) diye sum kora hoy; initial value 0 dile safe thake.
