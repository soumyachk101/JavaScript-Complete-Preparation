/* =============================================================
   08-Strings / 02-search-methods / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you check whether a string contains a given substring using includes()?

// ---- EXPLANATION ----
// includes() returns a boolean — true or false, not an index.
// So for a simple "does it exist or not" check, this is the cleanest way.
// The trap: many students think includes() returns a position, but it
// doesn't — only true/false. The substring must be an exact match; even
// a single letter difference makes it false.

// ---- CODE ----
const fullSentence = "JavaScript strings are powerful";

console.log("sentence ->", fullSentence);
console.log("has 'strings' ->", fullSentence.includes("strings"));
console.log("has 'powerful' ->", fullSentence.includes("powerful"));
console.log("has 'python' ->", fullSentence.includes("python"));

// ---- OUTPUT ----
// sentence -> JavaScript strings are powerful
// has 'strings' -> true
// has 'powerful' -> true
// has 'python' -> false

// ---- ANSWER ----
// includes() gives true if the substring exists, false otherwise — no index.
