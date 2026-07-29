/* =============================================================
   08-Strings / 06-regex-basics / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a regex literal in JavaScript and what kind of value does it create?

// ---- BEKKHA (Bangla) ----
// /cat/ ei slash-er majhe lekha jinis-ta ekta RegExp OBJECT, string noy.
// Tai typeof dile "object" ashe ar instanceof RegExp true hoy.
// source property-te pattern-ta thake, flags property-te i/g/m eishob thake.
// Notun der common bhul: /cat/ ke quote diye "cat" likhe fela - tokhon
// oita just ekta string hoye jay, regex power ta pawa jay na.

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
// placeholder

// ---- UTTOR (short answer) ----
// /cat/ ekta RegExp object banay; .source e pattern, .flags e flag thake.
