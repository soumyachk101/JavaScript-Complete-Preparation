/* =============================================================
   08-Strings / 05-split-join-templates / Q15
   ============================================================= */

// ---- QUESTION ----
// How does Array.from(text) convert a string into an array?

// ---- EXPLANATION ----
// Array.from() builds a real array from any iterable or array-like thing.
// Strings are iterable, so Array.from(text) gives a character array, just like spread.
// Advantage: it's a function call, so it fits easily into a pipeline or map.
// You can run any array method (map, filter, sort) on the result.

// ---- CODE ----
const languageName = "swift";
const charactersFromText = Array.from(languageName);

console.log("original string      :", languageName);
console.log("Array.from      :", JSON.stringify(charactersFromText));
console.log("same as spread?:", JSON.stringify(charactersFromText) === JSON.stringify([...languageName]));
console.log("sorted        :", JSON.stringify(Array.from(languageName).sort()));

// ---- OUTPUT ----
// original string      : swift
// Array.from      : ["s","w","i","f","t"]
// same as spread?: true
// sorted        : ["f","i","s","t","w"]

// ---- ANSWER ----
// Array.from(text) turns a string into a character array, giving the same result as spread [...text].
