/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q03
   ============================================================= */

// ---- QUESTION ----
// How do you read the length and individual characters of a string?

// ---- EXPLANATION ----
// .length is a property, not a method - no parentheses. Indexes run from 0 to
// length - 1, so the last character is at length - 1.
// str[index] returns undefined for an out-of-range index while charAt returns
// an empty string, and .at(-1) reads from the end.

// ---- CODE ----
const languageName = "JavaScript";

console.log("length:", languageName.length);
console.log("first character:", languageName[0]);
console.log("last character:", languageName[languageName.length - 1]);
console.log("last with at(-1):", languageName.at(-1));

console.log("out of range with []:", languageName[50]);
console.log("out of range with charAt:", JSON.stringify(languageName.charAt(50)));

// ---- OUTPUT ----
// length: 10
// first character: J
// last character: t
// last with at(-1): t
// out of range with []: undefined
// out of range with charAt: ""

// ---- ANSWER ----
// .length is a property; index 0 to length - 1, and .at(-1) reads from the end.
