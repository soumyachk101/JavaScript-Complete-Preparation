/* =============================================================
   08-Strings / 04-transform-methods / Q24
   ============================================================= */

// ---- QUESTION ----
// How do you reverse the ORDER OF THE WORDS in a sentence without reversing
// the letters inside each word?

// ---- EXPLANATION ----
// split(" ") turns the sentence into an array of words, reverse() flips that
// array, and join(" ") glues the words back into a sentence.
// The letters stay intact because reverse() operates on array items, and
// each item is a whole word.
// Trap: split("") with an EMPTY separator splits into characters instead, so
// the same chain then reverses the letters — a very easy typo to make.

// ---- CODE ----
const sentence = "JavaScript strings are immutable";

const reversedWords = sentence.split(" ").reverse().join(" ");
console.log("original      ->", sentence);
console.log("words reversed->", reversedWords);

const reversedLetters = sentence.split("").reverse().join("");
console.log("letters reversed ->", reversedLetters);

console.log("word array    ->", sentence.split(" "));
console.log("word count    ->", sentence.split(" ").length);

// ---- OUTPUT ----
// original      -> JavaScript strings are immutable
// words reversed-> immutable are strings JavaScript
// letters reversed -> elbatummi era sgnirts tpircSavaJ
// word array    -> [ 'JavaScript', 'strings', 'are', 'immutable' ]
// word count    -> 4

// ---- ANSWER ----
// split(" ") -> reverse() -> join(" ") reverses word order; using an empty
// separator instead reverses the characters.
