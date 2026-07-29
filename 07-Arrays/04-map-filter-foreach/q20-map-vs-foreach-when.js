/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q20
   ============================================================= */

// ---- QUESTION ----
// What is the practical difference between map() and forEach()?

// ---- EXPLANATION ----
// map() -> you want a new array (transform). forEach() -> you just want a side effect.
// If you don't use map()'s result, that's wasted memory - in that case forEach() is the right choice.
// You can build a new array using forEach() + push, but map() is shorter and cleaner.
// Rule: "am I creating new data?" -> map. "am I just doing something?" -> forEach.

// ---- CODE ----
const rupeeAmounts = [100, 250, 400];

const withGstList = rupeeAmounts.map(function (currentAmount) {
  return currentAmount * 1.18;
});

const manualList = [];
rupeeAmounts.forEach(function (currentAmount) {
  manualList.push(currentAmount * 1.18);
});

console.log("using map ->", withGstList);
console.log("using forEach + push ->", manualList);
console.log("is the result the same? ->", withGstList.join() === manualList.join());

// ---- OUTPUT ----
// using map -> [ 118, 295, 472 ]
// using forEach + push -> [ 118, 295, 472 ]
// is the result the same? -> true

// ---- ANSWER ----
// Use map() if you need a new array, use forEach() if you just want to perform an action.
