/* =============================================================
   04-Conditionals / 01-if-basics / Q11
   ============================================================= */

// ---- QUESTION ----
// How does the NOT operator `!` work inside an `if` condition, and what
// does the double NOT `!!` do to a value?

// ---- EXPLANATION ----
// The `!` operator flips a boolean: true becomes false, false becomes true.
// It also works on non-boolean values - it first checks truthy/falsy, then flips it.
// `!isLoggedIn` means "if not logged in" - a very common guard.
// `!!` (double NOT) simply converts a value to a boolean, like Boolean().
// Beginner trap: `!userAge > 5` and `!(userAge > 5)` are not the same thing, watch the parentheses.

// ---- CODE ----
const isLoggedIn = false;
const userName = "";
const stockCount = 5;

console.log("!isLoggedIn ->", !isLoggedIn);

if (!isLoggedIn) {
  console.log("User is not logged in -> show login page");
}

if (!userName) {
  console.log("userName is empty -> ask for a name");
}

console.log("!stockCount ->", !stockCount);
console.log("!!stockCount ->", !!stockCount);

if (!!stockCount) {
  console.log("Double NOT converts the value to a boolean");
}

if (!(stockCount > 10)) {
  console.log("Using parentheses to NOT the whole comparison");
}

// ---- OUTPUT ----
// !isLoggedIn -> true
// User is not logged in -> show login page
// userName is empty -> ask for a name
// !stockCount -> false
// !!stockCount -> true
// Double NOT converts the value to a boolean
// Using parentheses to NOT the whole comparison

// ---- ANSWER ----
// ! flips the condition, and it converts non-boolean values to truthy/falsy first.
// !! just converts to a boolean, a shortcut for Boolean().
