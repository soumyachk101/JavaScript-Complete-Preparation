/* =============================================================
   02-DataTypes / 02-numbers / Q16
   ============================================================= */

// ---- QUESTION ----
// What is Number.MAX_SAFE_INTEGER and what goes wrong beyond it?

// ---- EXPLANATION ----
// It is 2^53 - 1, the largest integer JavaScript can represent exactly. Past
// that point the gaps between representable values grow, so different integers
// start collapsing onto the same value.
// That is why large database IDs should travel as strings in JSON, not as
// numbers.

// ---- CODE ----
console.log("MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER);
console.log("is 2^53 - 1 safe?", Number.isSafeInteger(Number.MAX_SAFE_INTEGER));

const beyondLimit = Number.MAX_SAFE_INTEGER + 1;
const alsoBeyondLimit = Number.MAX_SAFE_INTEGER + 2;

console.log("+1 :", beyondLimit);
console.log("+2 :", alsoBeyondLimit);
console.log("are they equal?", beyondLimit === alsoBeyondLimit);
console.log("still safe?", Number.isSafeInteger(beyondLimit));

// ---- OUTPUT ----
// MAX_SAFE_INTEGER: 9007199254740991
// is 2^53 - 1 safe? true
// +1 : 9007199254740992
// +2 : 9007199254740992
// are they equal? true
// still safe? false

// ---- ANSWER ----
// 2^53 - 1; beyond it distinct integers collapse onto the same value, so send
// huge IDs as strings.
