/* =============================================================
   08-Strings / 02-search-methods / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you check whether a string contains a given substring using includes()?

// ---- BEKKHA (Bangla) ----
// includes() ekta boolean return kore -- true ba false, kono index noy.
// Tai simple "ache ki nai" check-er jonno eta sob theke clean way.
// Trap: onek student bhabe includes() position dey, kintu na -- shudhu true/false.
// Substring ta exact match hote hobe, spelling ek akkhor alada holeo false.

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

// ---- UTTOR (short answer) ----
// includes() substring thakle true dey, na thakle false -- index dey na.
