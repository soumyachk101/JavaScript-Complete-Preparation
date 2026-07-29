/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q10
   ============================================================= */

// ---- QUESTION ----
// If you skip semicolons, why does a line that STARTS with [ or ( break your
// code?

// ---- BEKKHA (Bangla) ----
// ASI tokhoni semicolon dey jokhon porer line diye statement ta continue kora
// jay NA. Kintu ekta line jodi [ ba ( diye shuru hoy, ta age-r line-er sathe
// jure jay -- index kora ba function call bhebe ney. Tokhon TypeError ase.
// Somadhan: semicolon dao, othoba oi line-er shurute ekta semicolon bosao.

// ---- CODE ----
const brokenSnippet = [
  "let runningTotal = 5",
  "let numberList = [1, 2]",
  "[1, 2].forEach(function (eachNumber) { runningTotal += eachNumber })",
].join("\n");

try {
  eval(brokenSnippet);
} catch (thrownError) {
  console.log("Broken snippet threw:", thrownError.name);
}

let runningTotal = 5;
let numberList = [1, 2];
[1, 2].forEach(function (eachNumber) {
  runningTotal += eachNumber;
});
console.log("With semicolons runningTotal =", runningTotal);
console.log("numberList is still:", numberList);

// ---- OUTPUT ----
// Broken snippet threw: TypeError
// With semicolons runningTotal = 8
// numberList is still: [ 1, 2 ]

// ---- UTTOR (short answer) ----
// [ ba ( diye shuru howa line age-r line-er sathe jure jay, tai semicolon
// deoa-i nirapod.
