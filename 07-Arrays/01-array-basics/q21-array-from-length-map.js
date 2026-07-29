/* =============================================================
   07-Arrays / 01-array-basics / Q21
   ============================================================= */

// ---- QUESTION ----
// Use Array.from({ length: 5 }) with and without a map function to generate a
// filled array, and explain why this works while new Array(5).map() does not.

// ---- EXPLANATION ----
// Array.from() can also take an array-like object - {length: 5} is array-like,
// because it has a length property.
// In this case Array.from fills every index from 0 to 4 itself, so there are no holes -
// every index becomes real (even though the value is undefined).
// Passing a map function as the second argument lets you generate values right away, like serial numbers.
// Trap: new Array(5).map(...) doesn't work because map skips holes - the array
// stays full of holes, so you get the original array back.

// ---- CODE ----
const undefinedSlots = Array.from({ length: 5 });
console.log("Array.from({length:5}) ->", undefinedSlots);
console.log("real keys ->", Object.keys(undefinedSlots));

const serialNumbers = Array.from({ length: 5 }, function makeSerial(currentValue, currentIndex) {
  return currentIndex + 1;
});
console.log("serialNumbers ->", serialNumbers);

const squareValues = Array.from({ length: 5 }, (unusedValue, currentIndex) => currentIndex * currentIndex);
console.log("squareValues ->", squareValues);

const brokenAttempt = new Array(5).map(function neverRuns(unusedValue, currentIndex) {
  return currentIndex + 1;
});
console.log("new Array(5).map ->", brokenAttempt);

// ---- OUTPUT ----
// Array.from({length:5}) -> [ undefined, undefined, undefined, undefined, undefined ]
// real keys -> [ '0', '1', '2', '3', '4' ]
// serialNumbers -> [ 1, 2, 3, 4, 5 ]
// squareValues -> [ 0, 1, 4, 9, 16 ]
// new Array(5).map -> [ <5 empty items> ]

// ---- ANSWER ----
// Array.from({length:n}, fn) creates a hole-free, fully populated array.
// new Array(n).map doesn't work because map skips holes.
