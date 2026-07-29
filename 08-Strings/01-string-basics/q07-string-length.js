/* =============================================================
   08-Strings / 01-string-basics / Q07
   ============================================================= */

// ---- QUESTION ----
// What exactly does the .length property of a string report, and is it a method?

// ---- EXPLANATION ----
// .length is a property, not a function, so you don't use parentheses () with it.
// It gives you how many characters are in the string, not an index.
// The last index is always length - 1, since indexing starts at 0.
// The trap is that writing .length() gives a "not a function" error.

// ---- CODE ----
const languageName = "JavaScript";

console.log("languageName ->", languageName);
console.log("length ->", languageName.length);
console.log("last index ->", languageName.length - 1);
console.log("last character ->", languageName[languageName.length - 1]);

try {
  console.log(languageName.length());
} catch (lengthError) {
  console.log("calling length() gives ->", lengthError.message);
}

// ---- OUTPUT ----
// languageName -> JavaScript
// length -> 10
// last index -> 9
// last character -> t
// calling length() gives -> languageName.length is not a function

// ---- ANSWER ----
// .length is a property that gives the character count; the last index is length - 1.
