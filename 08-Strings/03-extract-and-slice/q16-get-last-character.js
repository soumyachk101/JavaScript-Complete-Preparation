/* =============================================================
   08-Strings / 03-extract-and-slice / Q16
   ============================================================= */

// ---- QUESTION ----
// What are three ways to get the last character of a string, and which one
// is cleanest?

// ---- EXPLANATION ----
// Three ways: text[text.length - 1], text.slice(-1), text.at(-1).
// All three give the same character, but at(-1) is the cleanest, since you
// don't need to calculate with length — reducing the chance of an
// off-by-one bug. On an empty string, at(-1) gives undefined and slice(-1)
// gives an empty string.

// ---- CODE ----
const wordToCheck = "javascript";

console.log("length - 1 style ->", wordToCheck[wordToCheck.length - 1]);
console.log("slice(-1) style ->", wordToCheck.slice(-1));
console.log("at(-1) style ->", wordToCheck.at(-1));
console.log("at(-1) on an empty string ->", "".at(-1));

// ---- OUTPUT ----
// length - 1 style -> t
// slice(-1) style -> t
// at(-1) style -> t
// at(-1) on an empty string -> undefined

// ---- ANSWER ----
// at(-1) is the cleanest; slice(-1) also works.
