/* =============================================================
   07-Arrays / 05-reduce / Q06
   ============================================================= */

// ---- QUESTION ----
// What goes wrong if you forget to return the accumulator from the reduce callback?

// ---- BEKKHA (Bangla) ----
// return na dile callback undefined dey, ar sei undefined-i porer accumulator hoy.
// Ek step por-i shob hisheb noshto - number hole NaN ashe.
// Object accumulator hole aro kharap - porer step-e crash korte pare.
// Rule: reduce()-er callback-e sesh line-e accumulator return korte-i hobe.

// ---- CODE ----
const numberList = [1, 2, 3];

const brokenTotal = numberList.reduce(function (runningTotal, currentNumber) {
  runningTotal + currentNumber;
}, 0);

const fixedTotal = numberList.reduce(function (runningTotal, currentNumber) {
  return runningTotal + currentNumber;
}, 0);

console.log("return chhara ->", brokenTotal);
console.log("return dile ->", fixedTotal);

// ---- OUTPUT ----
// return chhara -> undefined
// return dile -> 6

// ---- UTTOR (short answer) ----
// Return na dile accumulator undefined hoye jay ar result NaN/undefined ashe.
