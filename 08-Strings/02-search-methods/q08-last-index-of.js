/* =============================================================
   08-Strings / 02-search-methods / Q08
   ============================================================= */

// ---- QUESTION ----
// When should you use lastIndexOf() instead of indexOf()?

// ---- EXPLANATION ----
// lastIndexOf() searches starting from the end, so it gives the index of
// the last occurrence.
// It's much more useful than indexOf() when extracting a file extension or
// domain name. The trap: the return value is still a 0-based absolute
// index, and it's still -1 when not found. The name suggests searching
// backwards, but the indexing itself is still counted from the left.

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

// ---- ANSWER ----
// lastIndexOf() gives the index of the last match; best for extracting an extension or the part after the last separator.
