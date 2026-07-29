/* =============================================================
   05-Loops / 01-for-loop / Q18
   ============================================================= */

// ---- QUESTION ----
// Can a for loop have more than one counter variable?

// ---- BEKKHA (Bangla) ----
// Ha — init-e comma diye kayekta variable, update-eo comma diye kayekta kaj.
// Bastob use: duidik theke ek sathe asha (palindrome check, array reverse).

// ---- CODE ----
const characterList = ["a", "b", "c", "d", "e"];

for (let leftIndex = 0, rightIndex = characterList.length - 1;
     leftIndex < rightIndex;
     leftIndex++, rightIndex--) {
  console.log("jora:", characterList[leftIndex], "<->", characterList[rightIndex]);
}

// ---- OUTPUT ----
// jora: a <-> e
// jora: b <-> d

// ---- UTTOR (short answer) ----
// Ha, init ar update-e comma diye ekadhik variable dewa jay.
