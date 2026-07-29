/* =============================================================
   08-Strings / 06-regex-basics / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you pull every integer and decimal out of a sentence, and what does match() return when nothing is found?

// ---- EXPLANATION ----
// /\d+/g finds whole runs of digits but stops at the dot, so "4.5" comes back
// as "4" and "5". Adding an optional decimal tail fixes it: /\d+(?:\.\d+)?/g.
// The (?: ) form is a non-capturing group, which is what you want here because
// match() with /g returns plain strings anyway.
// The results are always strings, so map them through Number before doing any
// arithmetic, otherwise + concatenates instead of adding.
// Trap: match() returns null — not an empty array — when there is no match, so
// chaining .map() straight onto it throws. Guard with ?? [] or an if.

// ---- CODE ----
const receiptText = "Bought 3 pens at 4.50 each and 2 books at 120 each";

console.log("naive \\d+ ->", JSON.stringify(receiptText.match(/\d+/g)));

const numberPattern = /\d+(?:\.\d+)?/g;
const numberStrings = receiptText.match(numberPattern);
console.log("with decimals ->", JSON.stringify(numberStrings));
console.log("still strings ->", typeof numberStrings[0]);

const numberValues = numberStrings.map(Number);
console.log("as numbers ->", JSON.stringify(numberValues));
console.log("sum        ->", numberValues.reduce((total, one) => total + one, 0));

const noNumberText = "no figures in this line";
console.log("no match returns ->", noNumberText.match(numberPattern));

try {
  noNumberText.match(numberPattern).map(Number);
} catch (err) {
  console.log("null trap -> error name:", err.name);
}

const safeNumbers = (noNumberText.match(numberPattern) ?? []).map(Number);
console.log("safe result ->", JSON.stringify(safeNumbers));

// ---- OUTPUT ----
// naive \d+ -> ["3","4","50","2","120"]
// with decimals -> ["3","4.50","2","120"]
// still strings -> string
// as numbers -> [3,4.5,2,120]
// sum        -> 129.5
// no match returns -> null
// null trap -> error name: TypeError
// safe result -> []

// ---- ANSWER ----
// /\d+(?:\.\d+)?/g captures integers and decimals as strings, and match() gives null (not []) when nothing matches.
