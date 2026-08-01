/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you build a brand-new array literal that inserts extra elements
// around a spread source, e.g. [0, ...originalArray, 99]?

// ---- EXPLANATION ----
// Inside an array literal, ...source unpacks each element of source in place,
// as if you had typed them out one by one. Because it is just literal syntax,
// you can freely mix plain values and spread elements anywhere in the list -
// spread does not have to be first or last, and you can use it more than once.
// The source array itself is never modified; only the new literal is built.

// ---- CODE ----
const originalArray = [10, 20, 30];

const wrappedArray = [0, ...originalArray, 99];
const middleArray = [1, 2, ...originalArray, 3, 4];

console.log("originalArray:", originalArray);
console.log("wrappedArray :", wrappedArray);
console.log("middleArray  :", middleArray);
console.log("original untouched?", originalArray.length === 3);

// ---- OUTPUT ----
// originalArray: [ 10, 20, 30 ]
// wrappedArray : [ 0, 10, 20, 30, 99 ]
// middleArray  : [
//    1, 2, 10, 20,
//   30, 3,  4
// ]
// original untouched? true

// ---- ANSWER ----
// [0, ...originalArray, 99] unpacks originalArray's elements between the two
// literal values, producing a new array without mutating the source.
