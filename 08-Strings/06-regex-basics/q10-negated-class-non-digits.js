/* =============================================================
   08-Strings / 06-regex-basics / Q10
   ============================================================= */

// ---- QUESTION ----
// What does a negated character class like [^0-9] match?

// ---- EXPLANATION ----
// Putting ^ at the START of a class negates it: "any character except these".
// So [^0-9] matches anything that's not a digit — letters, spaces,
// dashes, symbols, all of it.
// This is why replace(/[^0-9]/g, "") is used to pull only the digits out of some text.
// Trap: ^ only negates at the FIRST position of the class; anywhere else
// inside the class, ^ is just a literal caret character.

// ---- CODE ----
const mixedText = "a1b2c3";
console.log("non-digit chars ->", JSON.stringify(mixedText.match(/[^0-9]/g)));
console.log("digits kept     ->", mixedText.replace(/[^0-9]/g, ""));

const phoneText = "017-1234 5678";
console.log("clean phone     ->", phoneText.replace(/[^0-9]/g, ""));

console.log("caret first = negation ->", /[^abc]/.test("a"));
console.log("caret later = literal  ->", /[a^]/.test("^"));

// ---- OUTPUT ----
// non-digit chars -> ["a","b","c"]
// digits kept     -> 123
// clean phone     -> 01712345678
// caret first = negation -> false
// caret later = literal  -> true

// ---- ANSWER ----
// [^...] matches any character outside that set; ^ only negates at the first position.
