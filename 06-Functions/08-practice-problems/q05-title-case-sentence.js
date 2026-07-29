/* =============================================================
   06-Functions / 08-practice-problems / Q05
   ============================================================= */

// ---- QUESTION ----
// Write a function that converts any sentence to Title Case, where every word
// starts with a capital letter and the rest of the word is lowercase.

// ---- BEKKHA (Bangla) ----
// Prothome puro sentence lowercase koro, tarpor space diye split kore protita
// word er first letter uppercase koro ar baki ongsho slice(1) diye jog koro.
// String immutable, tai `word[0] = "A"` kokhono kaj korbe na -- notun string
// banate hobe.
// Common bug: shudhu `charAt(0).toUpperCase()` kore baki ongsho add na kora,
// ba prothome lowercase na kore "JAVASCRIPT" ke "JAVASCRIPT" i rekhe dewa.

// ---- CODE ----
function toTitleCase(sentenceText) {
  return sentenceText
    .toLowerCase()
    .split(" ")
    .map(function (singleWord) {
      if (singleWord.length === 0) {
        return singleWord;
      }
      return singleWord.charAt(0).toUpperCase() + singleWord.slice(1);
    })
    .join(" ");
}

console.log(toTitleCase("hello world from dhaka"));
console.log(toTitleCase("JAVASCRIPT function practice"));
console.log(toTitleCase("soumya loves closures"));

// ---- OUTPUT ----
// Hello World From Dhaka
// Javascript Function Practice
// Soumya Loves Closures

// ---- UTTOR (short answer) ----
// lowercase -> split -> first letter uppercase + slice(1) -> join.
// String change kora jay na, notun string banate hoy.
