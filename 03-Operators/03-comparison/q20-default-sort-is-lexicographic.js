/* =============================================================
   03-Operators / 03-comparison / Q20
   ============================================================= */

// ---- QUESTION ----
// Why does [10, 9, 100].sort() produce [10, 100, 9]?

// ---- EXPLANATION ----
// With no comparator, sort converts every element to a STRING and compares those
// strings by code unit - so "10" comes before "100" which comes before "9".
// This is specified behaviour, not a bug, and it silently corrupts numeric data.
// undefined values are always moved to the end and are never passed to the
// comparator.
// Always pass a comparator for numbers: (left, right) => left - right.
// Note that sort mutates the original array; copy it first with [...list] or
// use toSorted.

// ---- CODE ----
const measurements = [10, 9, 100, 1, 25];
console.log("default sort   :", [...measurements].sort());
console.log("numeric sort   :", [...measurements].sort((left, right) => left - right));
console.log("descending     :", [...measurements].sort((left, right) => right - left));

// Negative numbers are mangled worst of all by the default sort.
const temperatures = [-5, 3, -12, 0];
console.log("default sort   :", [...temperatures].sort());
console.log("numeric sort   :", [...temperatures].sort((left, right) => left - right));

// undefined always goes to the end.
console.log("with undefined :", [3, undefined, 1].sort((left, right) => left - right));

// sort mutates; toSorted does not.
const originalList = [3, 1, 2];
const sortedCopy = originalList.toSorted((left, right) => left - right);
console.log("original after toSorted:", originalList);
console.log("sorted copy            :", sortedCopy);

originalList.sort((left, right) => left - right);
console.log("original after sort    :", originalList);

// ---- OUTPUT ----
// default sort   : [ 1, 10, 100, 25, 9 ]
// numeric sort   : [ 1, 9, 10, 25, 100 ]
// descending     : [ 100, 25, 10, 9, 1 ]
// default sort   : [ -12, -5, 0, 3 ]
// numeric sort   : [ -12, -5, 0, 3 ]
// with undefined : [ 1, 3, undefined ]
// original after toSorted: [ 3, 1, 2 ]
// sorted copy            : [ 1, 2, 3 ]
// original after sort    : [ 1, 2, 3 ]

// ---- ANSWER ----
// sort compares elements as strings unless you pass a comparator, so always give
// it (left, right) => left - right for numbers.
