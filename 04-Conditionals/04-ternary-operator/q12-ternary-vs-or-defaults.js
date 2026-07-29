/* =============================================================
   04-Conditionals / 04-ternary-operator / Q12
   ============================================================= */

// ---- QUESTION ----
// How does a ternary let you write a default value more precisely than the ||
// operator does?

// ---- EXPLANATION ----
// `||` replaces every falsy value, including 0 and "".
// So even a valid 0 gets replaced by the default, which is a classic bug.
// With a ternary, you write your own condition, such as `value === undefined`.
// Now the default only kicks in for exactly the case you want.

// ---- CODE ----
const userScore = 0;
console.log("userScore =", userScore);

const withOr = userScore || 100;
console.log("userScore || 100        ->", withOr, "(bug: the valid 0 was lost)");

const withTernary = userScore === undefined ? 100 : userScore;
console.log("ternary undefined check ->", withTernary);

let missingScore;
console.log("missingScore =", missingScore);
console.log("ternary on missing      ->", missingScore === undefined ? 100 : missingScore);

// ---- OUTPUT ----
// userScore = 0
// userScore || 100        -> 100 (bug: the valid 0 was lost)
// ternary undefined check -> 0
// missingScore = undefined
// ternary on missing      -> 100

// ---- ANSWER ----
// || replaces every falsy value, so 0 gets lost.
// With a ternary, write your own condition so the default only applies for the undefined case.
