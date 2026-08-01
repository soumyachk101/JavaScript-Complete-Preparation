/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you copy an array with the spread operator, and what did people use
// before it existed?

// ---- EXPLANATION ----
// Assigning an array to a new variable copies only the reference, so both names
// point at the same array and a push through one is visible through the other.
// The old fixes were slice() with no arguments or [].concat(source).
// ES6 added [...source], which reads left to right as "a new array holding the
// elements of source" and works with any iterable, not just arrays.
// The trap: it is still a fresh outer array only - the elements themselves are
// shared, which matters as soon as they are objects.

// ---- CODE ----
const originalScores = [10, 20, 30];

const referenceOnly = originalScores;
const copyWithSlice = originalScores.slice();
const copyWithConcat = [].concat(originalScores);
const copyWithSpread = [...originalScores];

console.log("reference is the same array:", referenceOnly === originalScores);
console.log("spread copy is a new array:", copyWithSpread === originalScores);

copyWithSpread.push(40);
referenceOnly.push(99);

console.log("originalScores:", originalScores);
console.log("copyWithSlice :", copyWithSlice);
console.log("copyWithConcat:", copyWithConcat);
console.log("copyWithSpread:", copyWithSpread);

// ---- OUTPUT ----
// reference is the same array: true
// spread copy is a new array: false
// originalScores: [ 10, 20, 30, 99 ]
// copyWithSlice : [ 10, 20, 30 ]
// copyWithConcat: [ 10, 20, 30 ]
// copyWithSpread: [ 10, 20, 30, 40 ]

// ---- ANSWER ----
// Use [...source] to build a brand new array from the elements of source; it
// replaces the older source.slice() and [].concat(source) idioms.
