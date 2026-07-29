/* =============================================================
   08-Strings / 04-transform-methods / Q12
   ============================================================= */

// ---- QUESTION ----
// Why does replace() with a plain string pattern change only one occurrence
// even when the text contains several matches?

// ---- EXPLANATION ----
// When the first argument is a STRING, replace() stops after the very first
// match it finds and returns immediately.
// This is the single most common string bug in beginner code, because the
// call looks like it should fix the whole text.
// The two real fixes are replaceAll() or a regex carrying the /g flag.
// Trap: the bug hides well when your test text happens to contain only one
// occurrence of the pattern.

// ---- CODE ----
const noisySentence = "cats love cats and more cats";

console.log("original       ->", noisySentence);
console.log("replace once   ->", noisySentence.replace("cats", "dogs"));
console.log("replaceAll     ->", noisySentence.replaceAll("cats", "dogs"));
console.log("regex with g   ->", noisySentence.replace(/cats/g, "dogs"));

const singleMatchText = "cats love naps";
console.log("hidden bug case->", singleMatchText.replace("cats", "dogs"));

// ---- OUTPUT ----
// original       -> cats love cats and more cats
// replace once   -> dogs love cats and more cats
// replaceAll     -> dogs love dogs and more dogs
// regex with g   -> dogs love dogs and more dogs
// hidden bug case-> dogs love naps

// ---- ANSWER ----
// replace() with a string pattern swaps only the FIRST match.
// Use replaceAll() or a /g regex to change every occurrence.
