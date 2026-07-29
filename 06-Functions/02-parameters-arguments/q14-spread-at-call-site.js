/* =============================================================
   06-Functions / 02-parameters-arguments / Q14
   ============================================================= */

// ---- QUESTION ----
// How does the spread operator work at a function call site to turn an array
// into separate arguments?

// ---- BEKKHA (Bangla) ----
// Call er somoy fn(...arrayName) likhle array ta khule giye ek ekta alada
// argument hoye jay -- jemon Math.max(...numbers) mane Math.max(10, 20, 30).
// Ei jonnoi Math.max(numbersArray) NaN dey -- karon puro array ekta single
// argument hisebe jay ar number e convert hoy na.
// Common bug: purono apply() er bodole spread likhte bhule jawa, ba khub boro
// array (100k+) spread kore "Maximum call stack size exceeded" khawa.
// Spread multiple array ar single value ek sathe mix koreo lekha jay.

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

// ---- UTTOR (short answer) ----
// Call site e ...arrayName array ke alada alada argument e khule dey.
// Tai Math.max(...numbers) thik, kintu Math.max(numbers) NaN dey.
