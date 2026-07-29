/* =============================================================
   08-Strings / 06-regex-basics / Q07
   ============================================================= */

// ---- QUESTION ----
// What does the i flag do, and how does it change matching of upper and lower case text?

// ---- EXPLANATION ----
// By default, regex is case-sensitive — "java" and "Java" are different.
// With the /i flag, case is ignored, so it matches regardless of how the
// user typed it. This is very useful for search boxes, command names, and email domains.
// Trap: /i returns the ORIGINAL matched text as-is — it doesn't lowercase it.
// Flags can be combined: /gi means global + case-insensitive.

// ---- CODE ----
const nameText = "Soumya loves JavaScript and javascript";

console.log("strict /javascript/  ->", /javascript/.test(nameText));
console.log("with i /javascript/i ->", /javascript/i.test(nameText));
console.log("matched text kept as-is ->", nameText.match(/javascript/i)[0]);
console.log("all with /gi ->", JSON.stringify(nameText.match(/javascript/gi)));
console.log("words starting with s ->", JSON.stringify(nameText.match(/\bs\w+/gi)));

// ---- OUTPUT ----
// strict /javascript/  -> true
// with i /javascript/i -> true
// matched text kept as-is -> JavaScript
// all with /gi -> ["JavaScript","javascript"]
// words starting with s -> ["Soumya"]

// ---- ANSWER ----
// The i flag ignores case, but the matched text keeps its original casing.
