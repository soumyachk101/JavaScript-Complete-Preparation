/* =============================================================
   08-Strings / 03-extract-and-slice / Q10
   ============================================================= */

// ---- QUESTION ----
// How does substring treat a negative index?

// ---- BEKKHA (Bangla) ----
// substring negative index ke 0 dhore ney - shesh theke ginti kore na.
// Tai substring(-4) puro string fire dey, kintu slice(-4) shesh 4 ta dey.
// Keu jodi slice bhebe substring likhe fele, output ekdom onno hobe.
// Shesh theke kichu chaile SHOBSHOMOY slice use koro.

// ---- CODE ----
const invoiceCode = "INV-88231";

console.log("substring(-4) ->", invoiceCode.substring(-4));
console.log("slice(-4) ->", invoiceCode.slice(-4));
console.log("substring(-4) same as substring(0) ->", invoiceCode.substring(-4) === invoiceCode.substring(0));

// ---- OUTPUT ----
// substring(-4) -> INV-88231
// slice(-4) -> 8231
// substring(-4) same as substring(0) -> true

// ---- UTTOR (short answer) ----
// substring negative ke 0 kore dey; shesh theke chaile slice lagbe.
