/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you remove whitespace from only one side of a string, instead of
// both sides at once?

// ---- EXPLANATION ----
// `trim()` removes leading AND trailing whitespace. `trimStart()` removes
// only leading whitespace and `trimEnd()` removes only trailing whitespace,
// leaving the other side untouched. Useful when only one side's padding is
// meaningful to remove, e.g. cleaning user input that intentionally has
// trailing spaces you want to keep. Trap: neither of these removes
// whitespace in the middle of the string.

// ---- CODE ----
const paddedText = "   hello world   ";

console.log(`trim()      -> "${paddedText.trim()}"`);
console.log(`trimStart() -> "${paddedText.trimStart()}"`);
console.log(`trimEnd()   -> "${paddedText.trimEnd()}"`);
console.log("original untouched:", `"${paddedText}"`);

// ---- OUTPUT ----
// trim()      -> "hello world"
// trimStart() -> "hello world   "
// trimEnd()   -> "   hello world"
// original untouched: "   hello world   "

// ---- ANSWER ----
// `trim()` strips both ends; `trimStart()`/`trimEnd()` strip only the left
// or right side respectively, leaving the other side's whitespace intact.
