/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q19
   ============================================================= */

// ---- QUESTION ----
// How does optional chaining protect you when data may be missing?

// ---- EXPLANATION ----
// Reading a property of null or undefined throws a TypeError. The ?. operator
// short-circuits the whole chain and returns undefined instead.
// It works for properties (a?.b), array indexes (a?.[0]) and calls (a?.()).
// Pair it with ?? to supply a default in the same expression.

// ---- CODE ----
const apiResponse = { user: { profile: null } };

try {
  console.log(apiResponse.user.profile.email);
} catch (error) {
  console.log("without ?. :", error.constructor.name);
}

console.log("with ?.    :", apiResponse.user?.profile?.email);
console.log("with ?? too:", apiResponse.user?.profile?.email ?? "no email on file");

const emptyResponse = {};
console.log("array index:", emptyResponse.items?.[0] ?? "no items");
console.log("method call:", emptyResponse.getName?.() ?? "no method");

// ---- OUTPUT ----
// without ?. : TypeError
// with ?.    : undefined
// with ?? too: no email on file
// array index: no items
// method call: no method

// ---- ANSWER ----
// ?. returns undefined instead of throwing when part of the chain is missing;
// combine it with ?? for a default.
