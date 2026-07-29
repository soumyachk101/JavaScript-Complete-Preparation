/* =============================================================
   08-Strings / 03-extract-and-slice / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you pull out a portion of a string using slice(start, end)?

// ---- EXPLANATION ----
// slice(start, end) returns a portion of the string, and the original
// string stays completely unchanged (strings are immutable). start is the
// index to begin from, end is the index it will stop before. It returns a
// new string, so you must capture the result in a variable, or nothing happens.

// ---- CODE ----
const fullSentence = "JavaScript is fun";

const firstWord = fullSentence.slice(0, 10);
console.log("original string ->", fullSentence);
console.log("slice(0, 10) ->", firstWord);
console.log("original is still the same ->", fullSentence);

// ---- OUTPUT ----
// original string -> JavaScript is fun
// slice(0, 10) -> JavaScript
// original is still the same -> JavaScript is fun

// ---- ANSWER ----
// slice(start, end) gives a new substring; it never changes the original string.
