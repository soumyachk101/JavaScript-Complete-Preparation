/* =============================================================
   08-Strings / 06-regex-basics / Q21
   ============================================================= */

// ---- QUESTION ----
// How do positive and negative lookaheads let you stack independent rules into one password pattern?

// ---- EXPLANATION ----
// (?=...) is a positive lookahead: it checks that something CAN match ahead
// without consuming any characters. (?!...) is the negative version.
// Because a lookahead consumes nothing, several of them can be stacked at the
// same position, and each one tests the string independently.
// That is exactly what a password rule needs: one lookahead per requirement,
// then the real length check at the end.
// Trap: lookaheads only assert, they never appear in the matched text, so
// forgetting the trailing .{8,} leaves the pattern with no length rule at all.

// ---- CODE ----
const tagText = "price100 price";
console.log("positive lookahead at index ->", tagText.match(/price(?=\d)/).index);
console.log("negative lookahead at index ->", tagText.match(/price(?!\d)/).index);
console.log("matched text is the same    ->", tagText.match(/price(?=\d)/)[0], "length", tagText.match(/price(?=\d)/)[0].length);

const strongPasswordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

const candidatePasswords = [
  "Str0ng!pass",
  "alllowercase1!",
  "NoDigits!!aa",
  "Sh0rt!a",
  "NoSymbol123a",
];

for (const candidate of candidatePasswords) {
  console.log(candidate.padEnd(15), "->", strongPasswordPattern.test(candidate));
}

const noLengthRulePattern = /^(?=.*\d)(?=.*[A-Z])/;
console.log("missing length rule accepts ->", noLengthRulePattern.test("A1"));

// ---- OUTPUT ----
// positive lookahead at index -> 0
// negative lookahead at index -> 9
// matched text is the same    -> price length 5
// Str0ng!pass     -> true
// alllowercase1!  -> false
// NoDigits!!aa    -> false
// Sh0rt!a         -> false
// NoSymbol123a    -> false
// missing length rule accepts -> true

// ---- ANSWER ----
// Lookaheads assert without consuming, so stacking (?=...) and (?!...) checks one rule each builds a readable validator.
