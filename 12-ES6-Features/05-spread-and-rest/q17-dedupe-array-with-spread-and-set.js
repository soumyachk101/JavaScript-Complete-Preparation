/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you remove duplicates from an array with
// [...new Set(arrayWithDuplicates)]?

// ---- EXPLANATION ----
// A Set can only ever hold unique values - adding a value it already has is
// a no-op. Passing an array into new Set(...) drops every duplicate while
// keeping first-seen order, and then spreading that Set back into [...]
// converts it back into a plain array. The two features chain together:
// Set does the deduping, spread does the "turn it back into an array" step.

// ---- CODE ----
const numbersWithDuplicates = [1, 2, 2, 3, 4, 4, 4, 5, 1];

const uniqueNumbers = [...new Set(numbersWithDuplicates)];

console.log("numbersWithDuplicates:", numbersWithDuplicates);
console.log("uniqueNumbers        :", uniqueNumbers);
console.log("original length:", numbersWithDuplicates.length);
console.log("unique length  :", uniqueNumbers.length);

// ---- OUTPUT ----
// numbersWithDuplicates: [
//   1, 2, 2, 3, 4,
//   4, 4, 5, 1
// ]
// uniqueNumbers        : [ 1, 2, 3, 4, 5 ]
// original length: 9
// unique length  : 5

// ---- ANSWER ----
// new Set(array) drops duplicates, and [...set] converts the result back
// into a plain array, giving a one-line dedupe that preserves first-seen order.
