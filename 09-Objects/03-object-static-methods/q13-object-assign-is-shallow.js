/* =============================================================
   09-Objects / 03-object-static-methods / Q13
   ============================================================= */

// ---- QUESTION ----
// Why is Object.assign() called a shallow copy?

// ---- EXPLANATION ----
// Shallow means only ONE level gets copied. Top-level values are copied,
// but if a value is itself an object, its REFERENCE is copied, not a new object.
// So changing copy.nested.x also changes original.nested.x — a nasty bug.
// If you need a deep copy, you need structuredClone or manual recursion.

// ---- CODE ----
const originalUser = {
  name: "Soumya",
  address: { city: "Kolkata", pin: 700001 },
};

const shallowCopy = Object.assign({}, originalUser);
shallowCopy.name = "Riya";
shallowCopy.address.city = "Delhi";

console.log("original name =", originalUser.name);
console.log("original city =", originalUser.address.city);
console.log("nested is the same reference? ->", originalUser.address === shallowCopy.address);

// ---- OUTPUT ----
// original name = Soumya
// original city = Delhi
// nested is the same reference? -> true

// ---- ANSWER ----
// A shallow copy shares the reference to nested objects, so changing them affects both.
