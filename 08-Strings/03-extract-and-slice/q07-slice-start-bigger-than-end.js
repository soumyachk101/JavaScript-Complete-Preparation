/* =============================================================
   08-Strings / 03-extract-and-slice / Q07
   ============================================================= */

// ---- QUESTION ----
// What does slice return when the start index is greater than the end index?

// ---- EXPLANATION ----
// slice never swaps its arguments. If start > end, it just gives an EMPTY
// string — no error, no warning.
// This silent empty string is a big trap for beginners, because the bug
// surfaces somewhere else entirely. substring, however, is the opposite —
// it does swap them.

// ---- CODE ----
const productName = "Laptop";
const wrongOrderResult = productName.slice(4, 1);

console.log("slice(4, 1) result ->", JSON.stringify(wrongOrderResult));
console.log("result length ->", wrongOrderResult.length);
console.log("empty string is falsy ->", Boolean(wrongOrderResult));

// ---- OUTPUT ----
// slice(4, 1) result -> ""
// result length -> 0
// empty string is falsy -> false

// ---- ANSWER ----
// With slice, start > end gives an empty string, not an error.
