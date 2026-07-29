/* =============================================================
   08-Strings / 04-transform-methods / Q01
   ============================================================= */

// ---- QUESTION ----
// How do toUpperCase() and toLowerCase() work, and why is toLowerCase()
// the safe choice when comparing two strings typed by a user?

// ---- EXPLANATION ----
// Both methods return a BRAND NEW string; the original is never touched.
// String comparison with === is case sensitive, so "ADMIN" === "admin" is false.
// The usual fix is to normalize both sides to lower case before comparing.
// Trap: people call userName.toLowerCase() and then forget to store or use
// the result, because they expect the method to change the variable in place.

// ---- CODE ----
const productName = "Mechanical Keyboard";

console.log("original     ->", productName);
console.log("toUpperCase  ->", productName.toUpperCase());
console.log("toLowerCase  ->", productName.toLowerCase());
console.log("original again ->", productName);

const typedRole = "ADMIN";
const storedRole = "admin";

console.log("direct compare      ->", typedRole === storedRole);
console.log("normalized compare  ->", typedRole.toLowerCase() === storedRole.toLowerCase());

// ---- OUTPUT ----
// original     -> Mechanical Keyboard
// toUpperCase  -> MECHANICAL KEYBOARD
// toLowerCase  -> mechanical keyboard
// original again -> Mechanical Keyboard
// direct compare      -> false
// normalized compare  -> true

// ---- ANSWER ----
// toUpperCase/toLowerCase return new strings and never modify the original.
// Lower-case both sides before comparing user text with ===.
