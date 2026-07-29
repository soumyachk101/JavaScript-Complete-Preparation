/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q06
   ============================================================= */

// ---- QUESTION ----
// Why does map() sometimes return an array full of undefined values?

// ---- EXPLANATION ----
// If the callback doesn't return anything, JavaScript automatically returns undefined.
// map() builds an array out of those undefined values -> [undefined, undefined, ...].
// This is the number-one beginner mistake, because it doesn't show any error.
// Rule: the callback passed to map() must always have a "return".

// ---- CODE ----
const numberList = [1, 2, 3];

const brokenResult = numberList.map(function (currentNumber) {
  currentNumber * 2;
});
const fixedResult = numberList.map(function (currentNumber) {
  return currentNumber * 2;
});

console.log("without return ->", brokenResult);
console.log("with return ->", fixedResult);

// ---- OUTPUT ----
// without return -> [ undefined, undefined, undefined ]
// with return -> [ 2, 4, 6 ]

// ---- ANSWER ----
// Without a return the callback gives undefined, so map() builds an array of undefined values.
