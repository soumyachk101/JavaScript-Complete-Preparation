/* =============================================================
   03-Operators / 01-arithmetic / Q15
   ============================================================= */

// ---- QUESTION ----
// What happens when you divide by zero in JavaScript?

// ---- EXPLANATION ----
// Unlike most languages JavaScript does not throw: 1 / 0 is Infinity and
// -1 / 0 is -Infinity, because numbers follow the IEEE 754 floating point rules.
// Only 0 / 0 is undefined mathematically, and that gives NaN.
// The danger is silence - Infinity flows into totals, percentages and chart
// scales without any error, and only surfaces much later as "Infinity" on screen.
// Guard the divisor, or check the result with Number.isFinite.

// ---- CODE ----
console.log("1 / 0    :", 1 / 0);
console.log("-1 / 0   :", -1 / 0);
console.log("0 / 0    :", 0 / 0);
console.log("1 / -0   :", 1 / -0);
console.log("5 % 0    :", 5 % 0);

console.log("Number.isFinite(1 / 0):", Number.isFinite(1 / 0));
console.log("typeof Infinity       :", typeof Infinity);

// Wrong way: an average with no items.
const emptyScoreList = [];
const wrongAverage = emptyScoreList.reduce((sum, value) => sum + value, 0) / emptyScoreList.length;
console.log("wrong average:", wrongAverage);

// Right way: guard the divisor before dividing.
function safeAverage(numberList) {
  if (numberList.length === 0) return 0;
  return numberList.reduce((sum, value) => sum + value, 0) / numberList.length;
}
console.log("safe average (empty) :", safeAverage(emptyScoreList));
console.log("safe average (filled):", safeAverage([80, 90, 100]));

// ---- OUTPUT ----
// 1 / 0    : Infinity
// -1 / 0   : -Infinity
// 0 / 0    : NaN
// 1 / -0   : -Infinity
// 5 % 0    : NaN
// Number.isFinite(1 / 0): false
// typeof Infinity       : number
// wrong average: NaN
// safe average (empty) : 0
// safe average (filled): 90

// ---- ANSWER ----
// Dividing by zero yields Infinity or -Infinity (0 / 0 gives NaN) with no error,
// so guard the divisor yourself.
