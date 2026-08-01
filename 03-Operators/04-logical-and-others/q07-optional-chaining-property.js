/* =============================================================
   03-Operators / 04-logical-and-others / Q07
   ============================================================= */

// ---- QUESTION ----
// How does optional chaining ?. work for reading nested properties?

// ---- EXPLANATION ----
// "object?.property" reads the property only if object is not null and not
// undefined; otherwise the WHOLE expression short-circuits to undefined instead
// of throwing a TypeError.
// It can be chained across several levels - "a?.b?.c" - and the moment any link
// is missing, evaluation stops right there and the rest is never touched.
// It only guards against null/undefined, not against other falsy values like 0
// or "" - those are perfectly valid and are returned as-is.
// Combine it with ?? to supply a real fallback instead of undefined.

// ---- CODE ----
const shippedOrder = { customer: { address: { city: "Kolkata" } } };
const draftOrder = { customer: null };
const emptyOrder = {};

console.log("deep read (present):", shippedOrder.customer?.address?.city);
console.log("deep read (missing):", draftOrder.customer?.address?.city);
console.log("deep read (absent) :", emptyOrder.customer?.address?.city);

// Without the guard, the missing link throws.
try {
  console.log(draftOrder.customer.address.city);
} catch (error) {
  console.log("caught:", error.name + ":", error.message);
}

// Only null/undefined trigger the short-circuit - other falsy values pass through.
const measurements = { widthCm: 0, label: "" };
console.log("width (falsy but valid):", measurements.widthCm?.toString());
console.log("label (falsy but valid):", JSON.stringify(measurements?.label));

// Pair with ?? for a real default.
console.log("city with fallback:", draftOrder.customer?.address?.city ?? "Unknown city");

// ---- OUTPUT ----
// deep read (present): Kolkata
// deep read (missing): undefined
// deep read (absent) : undefined
// caught: TypeError: Cannot read properties of null (reading 'address')
// width (falsy but valid): 0
// label (falsy but valid): ""
// city with fallback: Unknown city

// ---- ANSWER ----
// object?.property short-circuits to undefined the moment a link is null or
// undefined, avoiding a TypeError while leaving other falsy values untouched.
