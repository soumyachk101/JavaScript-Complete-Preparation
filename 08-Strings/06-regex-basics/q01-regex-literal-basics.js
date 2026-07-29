/* =============================================================
   08-Strings / 06-regex-basics / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a regex literal in JavaScript and what kind of value does it create?

// ---- EXPLANATION ----
// /cat/ — the thing written between the slashes — is a RegExp OBJECT, not a string.
// So typeof gives "object" and instanceof RegExp is true.
// The source property holds the pattern, and the flags property holds
// things like i/g/m.
// A common beginner mistake: writing /cat/ in quotes as "cat" — that
// just becomes a plain string, losing all regex power.

// ---- CODE ----
const simplePattern = /cat/;
const sentenceText = "the cat sat on the mat";

console.log("pattern source ->", simplePattern.source);
console.log("pattern flags  ->", JSON.stringify(simplePattern.flags));
console.log("typeof pattern ->", typeof simplePattern);
console.log("is a RegExp    ->", simplePattern instanceof RegExp);
console.log("found at index ->", sentenceText.search(simplePattern));
console.log("not found      ->", sentenceText.search(/zebra/));

// ---- OUTPUT ----
// pattern source -> cat
// pattern flags  -> ""
// typeof pattern -> object
// is a RegExp    -> true
// found at index -> 4
// not found      -> -1

// ---- ANSWER ----
// /cat/ creates a RegExp object; .source holds the pattern, .flags holds the flags.
