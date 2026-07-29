/* =============================================================
   08-Strings / 05-split-join-templates / Q16
   ============================================================= */

// ---- QUESTION ----
// How does the second argument of Array.from(text, mapFunction) transform each character?

// ---- EXPLANATION ----
// Array.from()'s 2nd argument is a map function — it runs on each character
// and puts the transformed value into the array.
// Benefit: you don't need a separate .map() call; it's done in one pass.
// The map function receives (value, index), so you can use the position too.

// ---- CODE ----
const codeWord = "react";
const upperChars = Array.from(codeWord, (character) => character.toUpperCase());
const indexedChars = Array.from(codeWord, (character, index) => index + ":" + character);

console.log("original string      :", codeWord);
console.log("uppercase      :", JSON.stringify(upperChars));
console.log("with index      :", JSON.stringify(indexedChars));
console.log("back to a string:", upperChars.join(""));

// ---- OUTPUT ----
// original string      : react
// uppercase      : ["R","E","A","C","T"]
// with index      : ["0:r","1:e","2:a","3:c","4:t"]
// back to a string: REACT

// ---- ANSWER ----
// Array.from(text, fn) runs fn on each character to build the transformed array in one pass.
