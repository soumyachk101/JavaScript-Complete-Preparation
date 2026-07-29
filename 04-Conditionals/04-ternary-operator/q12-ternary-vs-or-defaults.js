/* =============================================================
   04-Conditionals / 04-ternary-operator / Q12
   ============================================================= */

// ---- QUESTION ----
// How does a ternary let you write a default value more precisely than the ||
// operator does?

// ---- BEKKHA (Bangla) ----
// || sob falsy value-ke replace kore dey, 0 ar "" o.
// Tai valid 0 thakleo default boshe jay, eta classic bug.
// Ternary-te tumi nije condition likho, jemon value === undefined.
// Ekhon sudhu jei case-e chao sei case-e default boshe.

// ---- CODE ----
const userScore = 0;
console.log("userScore =", userScore);

const withOr = userScore || 100;
console.log("userScore || 100        ->", withOr, "(bug: valid 0 hariye gelo)");

const withTernary = userScore === undefined ? 100 : userScore;
console.log("ternary undefined check ->", withTernary);

let missingScore;
console.log("missingScore =", missingScore);
console.log("ternary on missing      ->", missingScore === undefined ? 100 : missingScore);

// ---- OUTPUT ----
// userScore = 0
// userScore || 100        -> 100 (bug: valid 0 hariye gelo)
// ternary undefined check -> 0
// missingScore = undefined
// ternary on missing      -> 100

// ---- UTTOR (short answer) ----
// || sob falsy value replace kore, tai 0 hariye jay.
// Ternary-te nije condition likhe sudhu undefined case-e default dao.
