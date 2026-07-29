/* =============================================================
   04-Conditionals / 06-logical-operators / Q15
   ============================================================= */

// ---- QUESTION ----
// How do optional chaining `?.` and nullish coalescing `??` work together to
// read a deeply nested value safely and still give a sensible default?

// ---- EXPLANATION ----
// `?.` means: if the left side is null or undefined, the entire expression
// gives undefined instead of crashing.
// But displaying undefined doesn't look good, so pair it with `??` to give a default.
// `obj?.a?.b ?? "default"` -> if anything in the chain is missing, you get the default.
// `?.` shortens the chain, replacing the old `obj && obj.a && obj.a.b` style.

// ---- CODE ----
const orderWithAddress = { customer: { address: { city: "Kolkata" } } };
const orderWithoutAddress = { customer: {} };
const emptyOrder = null;

console.log("old style:", orderWithAddress.customer && orderWithAddress.customer.address && orderWithAddress.customer.address.city);
console.log("new style:", orderWithAddress.customer?.address?.city);

console.log("missing address ->", orderWithoutAddress.customer?.address?.city);
console.log("missing address + default ->", orderWithoutAddress.customer?.address?.city ?? "city unknown");
console.log("null order + default      ->", emptyOrder?.customer?.address?.city ?? "city unknown");

const configuredCity = orderWithAddress.customer?.address?.city ?? "city unknown";
console.log("configuredCity =", configuredCity);

// ---- OUTPUT ----
// old style: Kolkata
// new style: Kolkata
// missing address -> undefined
// missing address + default -> city unknown
// null order + default      -> city unknown
// configuredCity = Kolkata

// ---- ANSWER ----
// ?. gives undefined instead of crashing when something is missing, ?? replaces that undefined with a default.
// The combo obj?.a?.b ?? "default" is the most useful pattern here.
