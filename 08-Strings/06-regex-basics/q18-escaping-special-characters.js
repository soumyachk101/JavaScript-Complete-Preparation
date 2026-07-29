/* =============================================================
   08-Strings / 06-regex-basics / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you match a literal dot, dollar sign or parenthesis, and how do you escape user text before building a RegExp?

// ---- EXPLANATION ----
// Characters like . $ ^ * + ? ( ) [ ] { } | \ / carry special meaning, so a
// backslash in front of them asks for the literal character instead.
// An unescaped dot matches ANY character, which is why /3.14/ also matches
// "3x14" — a classic silent bug.
// When you build a RegExp from a variable, the user's text may contain those
// characters, so escape it first with a replace over the special set.
// Trap: inside the RegExp constructor the pattern is a string, so every
// backslash has to be doubled: "\\." not "\.".

// ---- CODE ----
const priceText = "Total is 3.14 dollars, not 3x14 dollars.";

console.log("unescaped dot ->", JSON.stringify(priceText.match(/3.14/g)));
console.log("escaped dot   ->", JSON.stringify(priceText.match(/3\.14/g)));

const symbolText = "cost $5 (final) [approved]";
console.log("literal dollar ->", symbolText.match(/\$\d/)[0]);
console.log("literal parens ->", symbolText.match(/\(\w+\)/)[0]);
console.log("literal bracket ->", symbolText.match(/\[\w+\]/)[0]);

function escapeForRegExp(rawText) {
  return rawText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const userTypedTerm = "3.14 (final)";
console.log("escaped source ->", escapeForRegExp(userTypedTerm));

const safePattern = new RegExp(escapeForRegExp(userTypedTerm));
console.log("safe pattern finds it ->", safePattern.test("value 3.14 (final) here"));
console.log("safe pattern rejects  ->", safePattern.test("value 3x14 (final) here"));

// ---- OUTPUT ----
// unescaped dot -> ["3.14","3x14"]
// escaped dot   -> ["3.14"]
// literal dollar -> $5
// literal parens -> (final)
// literal bracket -> [approved]
// escaped source -> 3\.14 \(final\)
// safe pattern finds it -> true
// safe pattern rejects  -> false

// ---- ANSWER ----
// A backslash makes a special character literal, and user text must be escaped before it becomes a RegExp.
