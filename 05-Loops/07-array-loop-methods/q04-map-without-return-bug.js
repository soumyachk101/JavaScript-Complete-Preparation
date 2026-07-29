/* =============================================================
   05-Loops / 07-array-loop-methods / Q04
   ============================================================= */

// ---- QUESTION ----
// Why does map sometimes give an array full of undefined?

// ---- BEKKHA (Bangla) ----
// Arrow function-e curly brace { } dile seta ekta BLOCK hoye jay, tokhon
// return nije nije hoy na — tumi likhte hobe. Brace na dile (concise body)
// value automatically return hoy. Brace diye return bhule gele map protita
// slot-e undefined bosay. Eta beginner-der sob theke common map bug.

// ---- CODE ----
const numberList = [1, 2, 3];

const brokenResultList = numberList.map((currentNumber) => {
  currentNumber * 2;              // return nei -> undefined
});

const fixedResultList = numberList.map((currentNumber) => {
  return currentNumber * 2;       // return ache -> thik
});

const shortResultList = numberList.map((currentNumber) => currentNumber * 2);

console.log("Brace kintu return nei:", brokenResultList);
console.log("Brace ar return ache:", fixedResultList);
console.log("Brace-i nei (concise):", shortResultList);

// ---- OUTPUT ----
// Brace kintu return nei: [ undefined, undefined, undefined ]
// Brace ar return ache: [ 2, 4, 6 ]
// Brace-i nei (concise): [ 2, 4, 6 ]

// ---- UTTOR (short answer) ----
// map-e brace dile return likhtei hobe, na hole puro array undefined hobe.
