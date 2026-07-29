/* =============================================================
   09-Objects / 01-object-basics / Q16
   ============================================================= */

// ---- QUESTION ----
// How does optional chaining (?.) protect deep property access?

// ---- EXPLANATION ----
// a?.b means: if a is null or undefined, the whole expression immediately
// becomes undefined and the rest of the chain isn't evaluated at all (short-circuit).
// So instead of crashing, you get undefined. But remember — if a is an
// object and b just doesn't exist on it, you'd still get undefined with no error either way.
// ?. only protects against null/undefined, not against a wrong key.

// ---- CODE ----
const orderData = {
  status: "shipped",
  customer: { name: "Nilima" },
};

console.log("existing chain =", orderData.customer?.name);
console.log("missing chain =", orderData.payment?.method);
console.log("even deeper =", orderData.payment?.card?.lastFour);
console.log("no crash, got undefined instead");

// ---- OUTPUT ----
// existing chain = Nilima
// missing chain = undefined
// even deeper = undefined
// no crash, got undefined instead

// ---- ANSWER ----
// ?. stops the chain and gives undefined when it hits null/undefined, instead of a TypeError.
