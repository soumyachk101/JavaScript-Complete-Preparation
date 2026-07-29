/* =============================================================
   07-Arrays / 01-array-basics / Q21
   ============================================================= */

// ---- QUESTION ----
// Use Array.from({ length: 5 }) with and without a map function to generate a
// filled array, and explain why this works while new Array(5).map() does not.

// ---- BEKKHA (Bangla) ----
// Array.from() array-like object niteo pare - {length: 5} holo array-like,
// karon tar length property ache.
// Array.from ei khetre 0 theke 4 porjonto protita index nije poRe, tai hole thake na -
// shob index real hoye jay (value undefined thakleo).
// Second argument-e map function dile sathe sathe value banano jay, jemon serial number.
// Trap: new Array(5).map(...) kaj kore na karon map hole skip kore - array-ta
// hole bhora thake, tai purano ta ferot ashe.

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

// ---- UTTOR (short answer) ----
// Array.from({length:n}, fn) hole-mukto bhora array banay.
// new Array(n).map kaj kore na karon map hole skip kore.
