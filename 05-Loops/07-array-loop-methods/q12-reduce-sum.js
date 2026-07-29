/* =============================================================
   05-Loops / 07-array-loop-methods / Q12
   ============================================================= */

// ---- QUESTION ----
// How does reduce work step by step when summing an array?

// ---- BEKKHA (Bangla) ----
// reduce ekta array-ke EKTA value-te chepe ane. Callback pay
// (accumulator, currentValue) ar ja return koro seta porer step-er
// accumulator hoye jay. Sob theke boro trap: return korte bhule gele
// accumulator undefined hoye jabe. Initial value dile prothom step-e
// accumulator = sei value.

// ---- CODE ----
const numberList = [5, 10, 15];

const totalSum = numberList.reduce((runningTotal, currentNumber) => {
  console.log("acc =", runningTotal, "| current =", currentNumber);
  return runningTotal + currentNumber;
}, 0);

console.log("Total sum:", totalSum);

// ---- OUTPUT ----
// acc = 0 | current = 5
// acc = 5 | current = 10
// acc = 15 | current = 15
// Total sum: 30

// ---- UTTOR (short answer) ----
// reduce = accumulator bhore bhore ekta final value; callback theke return korte hobe.
