/* =============================================================
   08-Strings / 06-regex-basics / Q13
   ============================================================= */

// ---- QUESTION ----
// How do the quantifiers *, +, ? and the braces {n}, {n,}, {n,m} control repetition?

// ---- EXPLANATION ----
// A quantifier applies to the ONE thing just before it: * means zero or more,
// + means one or more, ? means zero or one (optional).
// The brace form is the exact version: {3} is exactly three, {2,} is two or
// more, {2,4} is between two and four.
// Trap: * can match an empty string, so /\d*/ happily "succeeds" on text with
// no digits at all. Use + when at least one character is required.

// ---- CODE ----
const codeText = "a ab abb abbb abbbb";

console.log("ab*  (zero or more b) ->", JSON.stringify(codeText.match(/ab*/g)));
console.log("ab+  (one or more b)  ->", JSON.stringify(codeText.match(/ab+/g)));
console.log("ab?  (optional b)     ->", JSON.stringify(codeText.match(/ab?/g)));
console.log("ab{3} (exactly 3)     ->", JSON.stringify(codeText.match(/ab{3}/g)));
console.log("ab{2,} (2 or more)    ->", JSON.stringify(codeText.match(/ab{2,}/g)));
console.log("ab{2,3} (2 to 3)      ->", JSON.stringify(codeText.match(/ab{2,3}/g)));

const pinText = "pin 1234 and 12 and 123456";
console.log("exactly 4 digits ->", JSON.stringify(pinText.match(/\b\d{4}\b/g)));

const emptyStarMatch = "no digits here".match(/\d*/);
console.log("star on empty ->", JSON.stringify(emptyStarMatch[0]), "| length", emptyStarMatch[0].length);
console.log("plus on empty ->", "no digits here".match(/\d+/));

// ---- OUTPUT ----
// ab*  (zero or more b) -> ["a","ab","abb","abbb","abbbb"]
// ab+  (one or more b)  -> ["ab","abb","abbb","abbbb"]
// ab?  (optional b)     -> ["a","ab","ab","ab","ab"]
// ab{3} (exactly 3)     -> ["abbb","abbb"]
// ab{2,} (2 or more)    -> ["abb","abbb","abbbb"]
// ab{2,3} (2 to 3)      -> ["abb","abbb","abbb"]
// exactly 4 digits -> ["1234"]
// star on empty -> "" | length 0
// plus on empty -> null

// ---- ANSWER ----
// * is zero-or-more, + is one-or-more, ? is optional, and {n},{n,},{n,m} give exact counts.
