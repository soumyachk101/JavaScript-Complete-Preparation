/* =============================================================
   08-Strings / 05-split-join-templates / Q15
   ============================================================= */

// ---- QUESTION ----
// How does Array.from(text) convert a string into an array?

// ---- BEKKHA (Bangla) ----
// Array.from() je kono iterable ba array-like jinis theke real array banay.
// String iterable, tai Array.from(text) spread-er motoi character array dey.
// Suvidha: eta function call, tai map ba pipeline-e sohoje bosano jay.
// Result er upore array-r sob method (map, filter, sort) chalate paren.

// ---- CODE ----
const languageName = "swift";
const charactersFromText = Array.from(languageName);

console.log("mul string      :", languageName);
console.log("Array.from      :", JSON.stringify(charactersFromText));
console.log("spread-er sathe same?:", JSON.stringify(charactersFromText) === JSON.stringify([...languageName]));
console.log("sort kore        :", JSON.stringify(Array.from(languageName).sort()));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// Array.from(text) string-ke character array kore, spread [...text]-er same result dey.
