/* =============================================================
   08-Strings / 03-extract-and-slice / Q03
   ============================================================= */

// ---- QUESTION ----
// What happens when you call slice with only a start index and no end?

// ---- BEKKHA (Bangla) ----
// end na dile slice string-er SHESH porjonto sob niye ney.
// Eta khub kaje lage jokhon tumi jano kothay theke shuru, kintu shesh
// kothay ta niye matha ghamate chao na.
// slice(0) mane puro string-er ekta copy.

// ---- CODE ----
const filePath = "documents/report.pdf";

console.log("slice(10) ->", filePath.slice(10));
console.log("slice(0) puro copy ->", filePath.slice(0));
console.log("copy same content ->", filePath.slice(0) === filePath);

// ---- OUTPUT ----
// slice(10) -> report.pdf
// slice(0) puro copy -> documents/report.pdf
// copy same content -> true

// ---- UTTOR (short answer) ----
// end baad dile slice string-er shesh porjonto sob niye ney.
