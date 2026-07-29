/* =============================================================
   08-Strings / 05-split-join-templates / Q16
   ============================================================= */

// ---- QUESTION ----
// How does the second argument of Array.from(text, mapFunction) transform each character?

// ---- BEKKHA (Bangla) ----
// Array.from()-er 2nd argument ekta map function - protita character-er
// upor cholee ar transformed value array-te dhukiye dey.
// Faida: alada kore .map() call korte hoy na, ek pass-e kaj shesh.
// Map function (value, index) pay, tai position-o kaje lagano jay.

// ---- CODE ----
const codeWord = "react";
const upperChars = Array.from(codeWord, (character) => character.toUpperCase());
const indexedChars = Array.from(codeWord, (character, index) => index + ":" + character);

console.log("mul string      :", codeWord);
console.log("boro haate      :", JSON.stringify(upperChars));
console.log("index soho      :", JSON.stringify(indexedChars));
console.log("abar string kore:", upperChars.join(""));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// Array.from(text, fn) proti character-e fn chaliye transformed array ek pass-e banay.
