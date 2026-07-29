/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q15
   ============================================================= */

// ---- QUESTION ----
// How should an array be checked for "has items", and why is
// `if (results.length > 0)` safer than both `if (results)` and
// `if (results.length)`?

// ---- BEKKHA (Bangla) ----
// if (results) sudhu bole array-ta exist kore, khali ki na bole na.
// if (results.length) kaj kore, karon 0 falsy - kintu results null hole crash.
// Sob theke safe: array ache ki na + length > 0, dutoi ek sathe check kora.
// Optional chaining diye eta ek line-e hoy: results?.length > 0.
// null?.length -> undefined, ar undefined > 0 -> false, tai crash hoy na.

// ---- CODE ----
const emptyResults = [];
const foundResults = ["laptop", "mouse"];
const missingResults = null;

console.log("if (emptyResults) ->", Boolean(emptyResults), "(bhul, khali holeo true)");
console.log("if (emptyResults.length) ->", Boolean(emptyResults.length), "(thik)");
console.log("foundResults.length > 0 ->", foundResults.length > 0);

if (foundResults.length > 0) {
  console.log("Thik way -> paoa gelo", foundResults.length, "ta result");
}
if (emptyResults.length > 0) {
  console.log("Ei line ashbe na");
} else {
  console.log("Thik way -> kono result nei");
}

try {
  console.log(missingResults.length);
} catch (lengthError) {
  console.log("null.length porle crash ->", lengthError.name);
}

console.log("missingResults?.length =", missingResults?.length);
console.log("missingResults?.length > 0 ->", missingResults?.length > 0);

// ---- OUTPUT ----
// if (emptyResults) -> true (bhul, khali holeo true)
// if (emptyResults.length) -> false (thik)
// foundResults.length > 0 -> true
// Thik way -> paoa gelo 2 ta result
// Thik way -> kono result nei
// null.length porle crash -> TypeError
// missingResults?.length = undefined
// missingResults?.length > 0 -> false

// ---- UTTOR (short answer) ----
// Array-r truthiness kichu bole na, length dekha lage.
// Sob theke safe check: if (items?.length > 0).
