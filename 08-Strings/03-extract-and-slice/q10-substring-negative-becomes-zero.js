/* =============================================================
   08-Strings / 03-extract-and-slice / Q10
   ============================================================= */

// ---- QUESTION ----
// How does substring treat a negative index?

// ---- EXPLANATION ----
// substring treats a negative index as 0 — it does not count from the end.
// So substring(-4) returns the whole string, but slice(-4) returns the last 4 characters.
// If someone writes substring while thinking like slice, the output will
// be completely different.
// If you need something from the end, ALWAYS use slice.

// ---- CODE ----
const invoiceCode = "INV-88231";

console.log("substring(-4) ->", invoiceCode.substring(-4));
console.log("slice(-4) ->", invoiceCode.slice(-4));
console.log("substring(-4) same as substring(0) ->", invoiceCode.substring(-4) === invoiceCode.substring(0));

// ---- OUTPUT ----
// substring(-4) -> INV-88231
// slice(-4) -> 8231
// substring(-4) same as substring(0) -> true

// ---- ANSWER ----
// substring turns a negative index into 0; for counting from the end, you need slice.
