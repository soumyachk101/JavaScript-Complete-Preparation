/* =============================================================
   08-Strings / 02-search-methods / Q08
   ============================================================= */

// ---- QUESTION ----
// When should you use lastIndexOf() instead of indexOf()?

// ---- BEKKHA (Bangla) ----
// lastIndexOf() sesh theke shuru kore khoje, tai last occurrence-er index dey.
// File extension ba domain ber korar somoy eta indexOf() theke onek beshi kaje lage.
// Trap: return value tao 0-based absolute index, ar na paile -1-i ashe.
// Nam sune ulta mone hoy, kintu index ganona ekhaneo bam theke-i hoy.

// ---- CODE ----
const filePath = "/home/user/docs/report.final.pdf";

console.log("path ->", filePath);
console.log("first dot ->", filePath.indexOf("."));
console.log("last dot ->", filePath.lastIndexOf("."));
console.log("extension ->", filePath.slice(filePath.lastIndexOf(".") + 1));
console.log("file name ->", filePath.slice(filePath.lastIndexOf("/") + 1));
console.log("missing char ->", filePath.lastIndexOf("?"));

// ---- OUTPUT ----
// path -> /home/user/docs/report.final.pdf
// first dot -> 22
// last dot -> 28
// extension -> pdf
// file name -> report.final.pdf
// missing char -> -1

// ---- UTTOR (short answer) ----
// lastIndexOf() sesh match-er index dey; extension ba last separator ber korte best.
