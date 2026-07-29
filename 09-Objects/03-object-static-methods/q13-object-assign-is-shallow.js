/* =============================================================
   09-Objects / 03-object-static-methods / Q13
   ============================================================= */

// ---- QUESTION ----
// Why is Object.assign() called a shallow copy?

// ---- BEKKHA (Bangla) ----
// Shallow mane sudhu EK level copy hoy. Top-level value gulo copy hoy, kintu
// jodi kono value nijei object hoy tahole tar REFERENCE copy hoy, notun object noy.
// Fole copy.nested.x bodlale original.nested.x-o bodle jay - bhoyonkor bug.
// Deep copy chaile structuredClone ba manual recursion lagbe.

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
console.log("nested same reference? ->", originalUser.address === shallowCopy.address);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Shallow copy-te nested object-er reference share hoy, tai bhitore change dutotei lage.
