/* =============================================================
   09-Objects / 01-object-basics / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you use a computed (dynamic) key directly inside an object literal?

// ---- EXPLANATION ----
// Inside an object literal, writing [expression]: value makes the
// expression's RESULT become the key.
// Without the brackets, the expression's name itself becomes the literal key — that's the trap.
// You can put a template string, a function call, any expression you want inside the brackets.
// If two computed keys produce the same result, the later one overwrites the earlier one.

// ---- CODE ----
const fieldPrefix = "user";
const dynamicKeyName = "email";

const formValues = {
  [dynamicKeyName]: "soumya@example.com",
  [fieldPrefix + "Id"]: 101,
  [`${fieldPrefix}Role`]: "admin",
  dynamicKeyName: "a literal key without brackets",
};

console.log("object =", formValues);
console.log("keys =", Object.keys(formValues));

// ---- OUTPUT ----
// object = {
//   email: 'soumya@example.com',
//   userId: 101,
//   userRole: 'admin',
//   dynamicKeyName: 'a literal key without brackets'
// }
// keys = [ 'email', 'userId', 'userRole', 'dynamicKeyName' ]

// ---- ANSWER ----
// [expr]: value makes expr's result the key; without brackets, the name itself becomes a literal key.
