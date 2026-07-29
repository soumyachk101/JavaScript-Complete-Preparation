/* =============================================================
   05-Loops / 07-array-loop-methods / Q03
   ============================================================= */

// ---- QUESTION ----
// What does map do, and how is it different from forEach?

// ---- EXPLANATION ----
// map transforms every element and builds a NEW array with the same length
// as the original. The original array is never changed.
// forEach returns undefined, map returns a new array — that's the main
// difference. Use map when you want to transform, forEach when you just want to print.

// ---- CODE ----
const priceList = [100, 250, 400];

const priceWithTaxList = priceList.map((currentPrice) => currentPrice * 1.1);

console.log("Original array:", priceList);
console.log("New array:", priceWithTaxList);
console.log("Same length?", priceList.length === priceWithTaxList.length);

// ---- OUTPUT ----
// Original array: [ 100, 250, 400 ]
// New array: [ 110.00000000000001, 275, 440.00000000000006 ]
// Same length? true

// ---- ANSWER ----
// map transforms and returns a new array, leaving the original untouched, same length.
