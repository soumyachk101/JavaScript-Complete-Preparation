/* =============================================================
   04-Conditionals / 04-ternary-operator / Q06
   ============================================================= */

// ---- QUESTION ----
// Does the condition part of a ternary have to be a boolean, or does it follow
// the same truthy / falsy rules as an if statement?

// ---- BEKKHA (Bangla) ----
// Ternary-r condition-o same truthy / falsy niyom mane.
// Boolean na hole JS take boolean-e convert kore ney.
// Falsy value gulo: false, 0, -0, 0n, "", null, undefined, NaN.
// Trap: empty array [] ar empty object {} truthy, tai true branch cholé.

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

// ---- UTTOR (short answer) ----
// Na, boolean hote hobe na. Ternary-r condition if-er motoi truthy / falsy dekhe.
// [] ar {} truthy, mone rekho.
