/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q03
   ============================================================= */

// ---- QUESTION ----
// How do you merge two separate arrays into one with spread, e.g.
// [...arrayA, ...arrayB], and how does this differ from .concat()?

// ---- EXPLANATION ----
// [...arrayA, ...arrayB] unpacks both arrays into one new array literal.
// .concat() does the same basic job, but it only appends its argument(s)
// after the array it is called on - the source array is always first.
// Spread has no such restriction: because it is just literal syntax, you can
// interleave arrays and plain values in any order, e.g. [...arrayA, 99, ...arrayB].
// Both approaches produce a brand-new shallow array and leave the originals alone.

// ---- CODE ----
const arrayA = [1, 2, 3];
const arrayB = [4, 5, 6];

const mergedWithSpread = [...arrayA, ...arrayB];
const mergedWithConcat = arrayA.concat(arrayB);
const interleavedWithSpread = [...arrayA, 99, ...arrayB];

console.log("mergedWithSpread     :", mergedWithSpread);
console.log("mergedWithConcat     :", mergedWithConcat);
console.log("interleavedWithSpread:", interleavedWithSpread);
console.log("arrayA untouched?", arrayA.length === 3);
console.log("arrayB untouched?", arrayB.length === 3);

// ---- OUTPUT ----
// mergedWithSpread     : [ 1, 2, 3, 4, 5, 6 ]
// mergedWithConcat     : [ 1, 2, 3, 4, 5, 6 ]
// interleavedWithSpread: [
//   1, 2, 3, 99,
//   4, 5, 6
// ]
// arrayA untouched? true
// arrayB untouched? true

// ---- ANSWER ----
// [...arrayA, ...arrayB] merges two arrays like .concat(), but spread also
// lets you interleave arrays and literal values in any order, not just append.
