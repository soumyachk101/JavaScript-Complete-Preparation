/* =============================================================
   08-Strings / 06-regex-basics / Q02
   ============================================================= */

// ---- QUESTION ----
// When should you use the RegExp constructor, and why do backslashes need to be doubled?

// ---- EXPLANATION ----
// If the pattern is built at runtime (user input, a variable), you can't
// use a literal — you need new RegExp(patternString, flags).
// Trap: writing "\d" inside a string, JS eats that backslash, so the
// pattern ends up being just "d". The correct way is "\\d" — that keeps one backslash.
// Remember: a literal needs one backslash, a constructor string needs two.

// ---- CODE ----
const wordFromUser = "cat";
const dynamicPattern = new RegExp(wordFromUser, "i");
console.log("dynamic source ->", dynamicPattern.source);
console.log("dynamic test   ->", dynamicPattern.test("A CAT here"));

const wrongDigitPattern = new RegExp("\d");
const rightDigitPattern = new RegExp("\\d");
console.log("single backslash source ->", wrongDigitPattern.source);
console.log("double backslash source ->", rightDigitPattern.source);
console.log("wrong on 'ab5' ->", wrongDigitPattern.test("ab5"));
console.log("wrong on 'code' ->", wrongDigitPattern.test("code"));
console.log("right on 'ab5' ->", rightDigitPattern.test("ab5"));

// ---- OUTPUT ----
// dynamic source -> cat
// dynamic test   -> true
// single backslash source -> d
// double backslash source -> \d
// wrong on 'ab5' -> false
// wrong on 'code' -> true
// right on 'ab5' -> true

// ---- ANSWER ----
// For a dynamic pattern you need new RegExp; inside the string you must write "\\d".
