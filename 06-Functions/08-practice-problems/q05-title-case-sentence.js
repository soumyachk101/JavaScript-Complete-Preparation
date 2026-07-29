/* =============================================================
   06-Functions / 08-practice-problems / Q05
   ============================================================= */

// ---- QUESTION ----
// Write a function that converts any sentence to Title Case, where every word
// starts with a capital letter and the rest of the word is lowercase.

// ---- EXPLANATION ----
// First lowercase the whole sentence, then split by space and uppercase the
// first letter of each word, joining the rest with slice(1).
// Strings are immutable, so `word[0] = "A"` will never work -- a new string must be built.
// Common bug: only doing `charAt(0).toUpperCase()` without adding the rest of
// the word, or not lowercasing first, leaving "JAVASCRIPT" as "JAVASCRIPT".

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

// ---- ANSWER ----
// lowercase -> split -> uppercase first letter + slice(1) -> join.
// Strings can't be changed in place, a new string must be built.
