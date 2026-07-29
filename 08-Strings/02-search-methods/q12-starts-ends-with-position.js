/* =============================================================
   08-Strings / 02-search-methods / Q12
   ============================================================= */

// ---- QUESTION ----
// What do the extra position arguments of startsWith() and endsWith() actually mean?

// ---- BEKKHA (Bangla) ----
// startsWith(search, position) mane oi position theke string ta shuru dhora hobe.
// endsWith(search, endPosition) mane string-ta oi length porjonto kata ache dhore check.
// Trap: duito argument ek jinis noy -- ekta start point, onnyta virtual length.
// Mone rakho endsWith-er number ta index noy, koto ta character niye bhabbe seta.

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

// ---- UTTOR (short answer) ----
// startsWith-er number start index; endsWith-er number holo string-ke koto length dhorbe.
