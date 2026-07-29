/* =============================================================
   08-Strings / 06-regex-basics / Q24
   ============================================================= */

// ---- QUESTION ----
// How do g, i and m behave when combined, and what do pattern.flags and pattern.source report?

// ---- EXPLANATION ----
// Flags are independent switches: g finds every match instead of the first, i
// ignores case, and m makes ^ and $ match at every line edge.
// You can write them in any order — /gim/, /mig/ and /igm/ produce the same
// regex, because the engine stores a set, not a sequence.
// Reading them back is normalised: pattern.flags always returns them in a
// fixed alphabetical order, and pattern.source gives the pattern text without
// the slashes or flags.
// Trap: RegExp rejects a repeated flag, so new RegExp("a", "gg") throws a
// SyntaxError.

// ---- CODE ----
const noteText = "Error: disk full\nerror: retry later\nOK: done";

console.log("plain ^Error ->", JSON.stringify(noteText.match(/^Error/g)));
console.log("with i       ->", JSON.stringify(noteText.match(/^error/gi)));
console.log("with m only  ->", JSON.stringify(noteText.match(/^error.*/gm)));
console.log("g + i + m    ->", JSON.stringify(noteText.match(/^error.*$/gim)));

const orderOnePattern = /^error/gim;
const orderTwoPattern = /^error/mig;
console.log("flags of gim ->", orderOnePattern.flags);
console.log("flags of mig ->", orderTwoPattern.flags);
console.log("same flags   ->", orderOnePattern.flags === orderTwoPattern.flags);
console.log("source       ->", orderOnePattern.source);
console.log("individual   ->", orderOnePattern.global, orderOnePattern.ignoreCase, orderOnePattern.multiline);

const builtPattern = new RegExp("^error.*$", "gim");
console.log("constructor equals literal ->", builtPattern.flags === orderOnePattern.flags);

try {
  new RegExp("error", "gg");
} catch (err) {
  console.log("duplicate flag -> error name:", err.name);
}

// ---- OUTPUT ----
// plain ^Error -> ["Error"]
// with i       -> ["Error"]
// with m only  -> ["error: retry later"]
// g + i + m    -> ["Error: disk full","error: retry later"]
// flags of gim -> gim
// flags of mig -> gim
// same flags   -> true
// source       -> ^error
// individual   -> true true true
// constructor equals literal -> true
// duplicate flag -> error name: SyntaxError

// ---- ANSWER ----
// g, i and m are independent switches whose order never matters; pattern.flags reports them alphabetically and pattern.source gives the bare pattern.
