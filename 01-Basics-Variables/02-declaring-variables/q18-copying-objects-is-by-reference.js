/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q18
   ============================================================= */

// ---- QUESTION ----
// What happens when you assign an object from one variable to another?

// ---- EXPLANATION ----
// The object itself is not copied - only the reference (the address) is. Both
// variables now point at the SAME object in memory, so a change through one
// is visible through the other.
// This surprises everyone once. To get an independent copy use the spread
// syntax { ...original } for a shallow copy, or structuredClone() for a deep
// copy.

// ---- CODE ----
const originalUser = { name: "Soumya", city: "Kolkata" };
const secondReference = originalUser;

secondReference.city = "Delhi";

console.log("originalUser.city:", originalUser.city);
console.log("same object?", originalUser === secondReference);

const shallowCopy = { ...originalUser };
shallowCopy.city = "Mumbai";

console.log("after copying with spread:");
console.log("  originalUser.city:", originalUser.city);
console.log("  shallowCopy.city:", shallowCopy.city);
console.log("  same object?", originalUser === shallowCopy);

// ---- OUTPUT ----
// originalUser.city: Delhi
// same object? true
// after copying with spread:
//   originalUser.city: Delhi
//   shallowCopy.city: Mumbai
//   same object? false

// ---- ANSWER ----
// Objects are copied by reference; use { ...obj } or structuredClone() to get
// a real copy.
