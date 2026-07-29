/* =============================================================
   08-Strings / 01-string-basics / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you write a multi-line string using template literals compared to using \n?

// ---- BEKKHA (Bangla) ----
// Template literal-e sotti sotti Enter mere notun line lekha jay, jeta
// output-e newline hisebe-i ashe.
// Normal quoted string-e Enter mara jay na, okhane \n likhte hoy.
// Trap holo: template literal-e indentation-er space-gulo-o string-er
// bhitore dhuke jay, tai bhitore extra space na dewa bhalo.

// ---- CODE ----
const addressWithBacktick = `Line one
Line two
Line three`;

const addressWithEscape = "Line one\nLine two\nLine three";

console.log("backtick multi-line ->");
console.log(addressWithBacktick);
console.log("backslash-n multi-line ->");
console.log(addressWithEscape);
console.log("duita string same? ->", addressWithBacktick === addressWithEscape);
console.log("length ->", addressWithBacktick.length, addressWithEscape.length);

// ---- OUTPUT ----
// backtick multi-line ->
// Line one
// Line two
// Line three
// backslash-n multi-line ->
// Line one
// Line two
// Line three
// duita string same? -> true
// length -> 28 28

// ---- UTTOR (short answer) ----
// Backtick-e sorasori Enter chole, normal quote-e \n likhte hoy; result same.
