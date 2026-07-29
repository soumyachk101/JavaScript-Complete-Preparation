/* =============================================================
   06-Functions / 02-parameters-arguments / Q14
   ============================================================= */

// ---- QUESTION ----
// How does the spread operator work at a function call site to turn an array
// into separate arguments?

// ---- EXPLANATION ----
// Writing fn(...arrayName) at a call unpacks the array into separate individual
// arguments -- e.g., Math.max(...numbers) means Math.max(10, 20, 30).
// This is why Math.max(numbersArray) gives NaN -- because the whole array goes
// in as a single argument and doesn't convert to a number.
// Common bug: forgetting to use spread instead of the old apply(), or spreading
// a very large array (100k+) and getting "Maximum call stack size exceeded".
// Spread can also be mixed with multiple arrays and single values together.

// ---- CODE ----
const monthlySales = [4500, 8200, 1300, 9600];

console.log("WRONG (whole array as one argument):", Math.max(monthlySales));
console.log("RIGHT (spread into separate arguments):", Math.max(...monthlySales));
console.log("Old style with apply:", Math.max.apply(null, monthlySales));

function showThreeScores(firstScore, secondScore, thirdScore) {
  console.log("firstScore:", firstScore, "| secondScore:", secondScore, "| thirdScore:", thirdScore);
}

const scoreList = [90, 75, 60];
showThreeScores(...scoreList);

// Spread can be mixed with normal arguments and multiple arrays
const startPrices = [100, 200];
const endPrices = [300, 400];
function sumAllPrices(...allPrices) {
  return allPrices.reduce(function (total, onePrice) { return total + onePrice; }, 0);
}
console.log("Mixed spread total:", sumAllPrices(50, ...startPrices, 25, ...endPrices));

// Spread works on any iterable, not only arrays
function countLetters(...letterList) {
  console.log("letters:", letterList, "| count:", letterList.length);
}
countLetters(..."NODE");

// ---- OUTPUT ----
// WRONG (whole array as one argument): NaN
// RIGHT (spread into separate arguments): 9600
// Old style with apply: 9600
// firstScore: 90 | secondScore: 75 | thirdScore: 60
// Mixed spread total: 1075
// letters: [ 'N', 'O', 'D', 'E' ] | count: 4

// ---- ANSWER ----
// At a call site, ...arrayName unpacks an array into separate individual arguments.
// So Math.max(...numbers) is correct, but Math.max(numbers) gives NaN.
