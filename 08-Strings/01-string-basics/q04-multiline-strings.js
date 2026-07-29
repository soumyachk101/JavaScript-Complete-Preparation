/* =============================================================
   08-Strings / 01-string-basics / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you write a multi-line string using template literals compared to using \n?

// ---- EXPLANATION ----
// In a template literal you can press Enter to create a real new line,
// which shows up as a newline in the output.
// In a normal quoted string you cannot press Enter — you have to write \n instead.
// The trap is that in a template literal, the indentation spaces also
// become part of the string, so it's best not to add extra spaces inside.

// ---- CODE ----
const addressWithBacktick = `Line one
Line two
Line three`;

const addressWithEscape = "Line one\nLine two\nLine three";

console.log("backtick multi-line ->");
console.log(addressWithBacktick);
console.log("backslash-n multi-line ->");
console.log(addressWithEscape);
console.log("are both strings the same? ->", addressWithBacktick === addressWithEscape);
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
// are both strings the same? -> true
// length -> 28 28

// ---- ANSWER ----
// Backticks let you press Enter directly; normal quotes need \n; the result is the same.
