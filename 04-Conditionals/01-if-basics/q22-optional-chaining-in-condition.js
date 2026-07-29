/* =============================================================
   04-Conditionals / 01-if-basics / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you safely read a nested object property inside an `if` condition,
// and what does optional chaining `?.` do when a middle level is missing?

// ---- EXPLANATION ----
// Writing `guestProfile.address.city` throws a TypeError if `address` is undefined.
// Old solution: guard step by step with `&&` (a && a.b && a.b.c).
// New solution: optional chaining `?.` - if any step in the middle is
// null/undefined, the whole expression immediately returns undefined instead
// of throwing an error.
// `undefined === "Kolkata"` is false, so the if block silently skips.
// TypeError is a runtime error, so it can be caught with try/catch - shown below.

// ---- CODE ----
const userProfile = {
  name: "Soumya",
  address: {
    city: "Kolkata"
  }
};

const guestProfile = {
  name: "Guest"
};

console.log("userProfile.address.city =", userProfile.address.city);

if (userProfile.address && userProfile.address.city === "Kolkata") {
  console.log("Old way: check by guarding with &&");
}

if (userProfile?.address?.city === "Kolkata") {
  console.log("Optional chaining: safe check in one line with ?.");
}

console.log("guestProfile?.address?.city =", guestProfile?.address?.city);

if (guestProfile?.address?.city === "Kolkata") {
  console.log("This line won't print, value is undefined");
}

try {
  if (guestProfile.address.city === "Kolkata") {
    console.log("This line won't print either");
  }
} catch (error) {
  console.log("Error without ?.:", error.name);
  console.log("Message:", error.message);
}

// ---- OUTPUT ----
// userProfile.address.city = Kolkata
// Old way: check by guarding with &&
// Optional chaining: safe check in one line with ?.
// guestProfile?.address?.city = undefined
// Error without ?.: TypeError
// Message: Cannot read properties of undefined (reading 'city')

// ---- ANSWER ----
// ?. returns undefined when a step in the middle is missing, instead of throwing an error.
// So use ?. to safely check nested properties in a condition.
