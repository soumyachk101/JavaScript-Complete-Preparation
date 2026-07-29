/* =============================================================
   04-Conditionals / 04-ternary-operator / Q06
   ============================================================= */

// ---- QUESTION ----
// Does the condition part of a ternary have to be a boolean, or does it follow
// the same truthy / falsy rules as an if statement?

// ---- EXPLANATION ----
// A ternary's condition follows the same truthy/falsy rules.
// If it isn't a boolean, JS converts it to one on its own.
// The falsy values: false, 0, -0, 0n, "", null, undefined, NaN.
// Trap: an empty array [] and an empty object {} are truthy, so the true branch runs.

// ---- CODE ----
const emptyName = "";
console.log('emptyName ""      ->', emptyName ? "truthy" : "falsy");

const zeroCount = 0;
console.log("zeroCount 0       ->", zeroCount ? "truthy" : "falsy");

const emptyCart = [];
console.log("emptyCart []      ->", emptyCart ? "truthy" : "falsy");

const emptyUser = {};
console.log("emptyUser {}      ->", emptyUser ? "truthy" : "falsy");

const missingValue = null;
console.log("missingValue null ->", missingValue ? "truthy" : "falsy");

const zeroString = "0";
console.log('zeroString "0"    ->', zeroString ? "truthy" : "falsy");

// ---- OUTPUT ----
// emptyName ""      -> falsy
// zeroCount 0       -> falsy
// emptyCart []      -> truthy
// emptyUser {}      -> truthy
// missingValue null -> falsy
// zeroString "0"    -> truthy

// ---- ANSWER ----
// No, it doesn't have to be a boolean. A ternary's condition follows the same truthy/falsy rules as if.
// Remember that [] and {} are truthy.
