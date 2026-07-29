/* =============================================================
   08-Strings / 02-search-methods / Q07
   ============================================================= */

// ---- QUESTION ----
// How does the second argument of indexOf() change where the search begins?

// ---- EXPLANATION ----
// indexOf(search, fromIndex) starts searching from fromIndex.
// The return value, though, is still the absolute index within the whole
// string, not a local index relative to the slice.
// The trap: many students think the returned index is counted from
// fromIndex — it's not. This behavior is the basis for finding all
// occurrences in a loop.

// ---- CODE ----
const logLine = "error: disk error at sector";

const firstHit = logLine.indexOf("error");
const secondHit = logLine.indexOf("error", firstHit + 1);

console.log("log ->", logLine);
console.log("first error at ->", firstHit);
console.log("second error at ->", secondHit);
console.log("third error at ->", logLine.indexOf("error", secondHit + 1));

// ---- OUTPUT ----
// log -> error: disk error at sector
// first error at -> 0
// second error at -> 12
// third error at -> -1

// ---- ANSWER ----
// The search starts from fromIndex, but the returned index stays absolute for the whole string.
