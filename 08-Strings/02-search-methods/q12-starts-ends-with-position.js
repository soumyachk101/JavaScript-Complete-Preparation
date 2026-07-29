/* =============================================================
   08-Strings / 02-search-methods / Q12
   ============================================================= */

// ---- QUESTION ----
// What do the extra position arguments of startsWith() and endsWith() actually mean?

// ---- EXPLANATION ----
// startsWith(search, position) means the string is treated as starting from that position.
// endsWith(search, endPosition) means the check treats the string as if it
// were cut off at that length.
// The trap: the two arguments are not the same kind of thing — one is a
// start point, the other is a virtual length.
// Remember that endsWith's number is not an index, it's how many
// characters to consider.

// ---- CODE ----
const orderCode = "ORD-2026-XY";

console.log("code ->", orderCode);
console.log("startsWith ORD ->", orderCode.startsWith("ORD"));
console.log("startsWith 2026 at 4 ->", orderCode.startsWith("2026", 4));
console.log("startsWith 2026 at 0 ->", orderCode.startsWith("2026", 0));
console.log("endsWith ORD in first 3 ->", orderCode.endsWith("ORD", 3));
console.log("endsWith 2026 in first 8 ->", orderCode.endsWith("2026", 8));

// ---- OUTPUT ----
// code -> ORD-2026-XY
// startsWith ORD -> true
// startsWith 2026 at 4 -> true
// startsWith 2026 at 0 -> false
// endsWith ORD in first 3 -> true
// endsWith 2026 in first 8 -> true

// ---- ANSWER ----
// startsWith's number is a start index; endsWith's number is how much of the string's length to consider.
