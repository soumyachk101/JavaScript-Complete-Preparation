/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q07
   ============================================================= */

// ---- QUESTION ----
// How does the `Boolean()` function convert any value into a real boolean,
// and how is it different from just using the value inside an `if`?

// ---- EXPLANATION ----
// `Boolean(value)` follows the same coercion rules that run inside `if (value)`.
// The difference is: `Boolean()` RETURNS an actual boolean, which can be stored.
// `if (value)` only makes a decision, it doesn't give back a value.
// Printing `Boolean(value)` while debugging is really useful.
// One trap: `new Boolean(false)` - this is an object, so it's truthy. Never use `new`.

// ---- CODE ----
console.log("Boolean(1) =", Boolean(1));
console.log("Boolean(0) =", Boolean(0));
console.log('Boolean("hello") =', Boolean("hello"));
console.log('Boolean("") =', Boolean(""));
console.log("Boolean(null) =", Boolean(null));
console.log("Boolean(undefined) =", Boolean(undefined));
console.log("Boolean([]) =", Boolean([]));
console.log("Boolean({}) =", Boolean({}));

const discountValue = 0;
const isDiscountActive = Boolean(discountValue);
console.log("discountValue =", discountValue);
console.log("isDiscountActive =", isDiscountActive, "-> type:", typeof isDiscountActive);

// ---- OUTPUT ----
// Boolean(1) = true
// Boolean(0) = false
// Boolean("hello") = true
// Boolean("") = false
// Boolean(null) = false
// Boolean(undefined) = false
// Boolean([]) = true
// Boolean({}) = true
// discountValue = 0
// isDiscountActive = false -> type: boolean

// ---- ANSWER ----
// Boolean(value) converts a value to a real boolean using the same truthy/falsy rules and returns it.
// if (value) only makes the branch decision, while Boolean() lets you store the result in a variable.
