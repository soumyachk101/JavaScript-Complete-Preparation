/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q16
   ============================================================= */

// ---- QUESTION ----
// Why does mutating a nested object or array inside a spread-cloned object
// also change the original?

// ---- EXPLANATION ----
// { ...source } (and [...source]) only copies one level deep: it creates a
// new outer container, but any property whose value is itself an object or
// array is copied as a reference, not as a fresh copy. So the clone's nested
// object and the original's nested object are literally the same object in
// memory - changing a nested property through one is visible through the
// other. Fixing this needs a deep clone (structuredClone, recursion, or a
// library), not another level of spread.

// ---- CODE ----
const originalUser = {
  name: "Alice",
  address: { city: "New York", zip: "10001" },
};

const clonedUser = { ...originalUser };

console.log("clonedUser is a different object?", clonedUser !== originalUser);
console.log("nested address is the same object?", clonedUser.address === originalUser.address);

clonedUser.address.city = "Los Angeles";

console.log("originalUser.address.city:", originalUser.address.city);
console.log("clonedUser.address.city  :", clonedUser.address.city);

// ---- OUTPUT ----
// clonedUser is a different object? true
// nested address is the same object? true
// originalUser.address.city: Los Angeles
// clonedUser.address.city  : Los Angeles

// ---- ANSWER ----
// Spread only copies the top level; nested objects/arrays stay shared by
// reference, so mutating them through the clone mutates the original too.
