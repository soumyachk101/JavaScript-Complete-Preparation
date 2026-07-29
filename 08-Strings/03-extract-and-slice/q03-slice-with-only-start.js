/* =============================================================
   08-Strings / 03-extract-and-slice / Q03
   ============================================================= */

// ---- QUESTION ----
// What happens when you call slice with only a start index and no end?

// ---- EXPLANATION ----
// Without an end, slice takes everything up to the END of the string.
// This is very useful when you know where to start but don't want to
// worry about where it ends.
// slice(0) means a copy of the entire string.

// ---- CODE ----
const filePath = "documents/report.pdf";

console.log("slice(10) ->", filePath.slice(10));
console.log("slice(0) full copy ->", filePath.slice(0));
console.log("copy has the same content ->", filePath.slice(0) === filePath);

// ---- OUTPUT ----
// slice(10) -> report.pdf
// slice(0) full copy -> documents/report.pdf
// copy has the same content -> true

// ---- ANSWER ----
// Omitting end makes slice take everything up to the end of the string.
