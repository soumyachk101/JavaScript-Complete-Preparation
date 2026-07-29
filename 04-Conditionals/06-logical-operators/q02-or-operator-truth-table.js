/* =============================================================
   04-Conditionals / 06-logical-operators / Q02
   ============================================================= */

// ---- QUESTION ----
// How does the OR operator `||` behave, and what is its complete truth table
// when both sides are plain boolean values?

// ---- EXPLANATION ----
// || means "or". If either side is true, the result is true.
// Only if both sides are false is the result false.
// Use || when any one of several paths being true is enough.
// Trap: don't think of || as "exactly one must be true", it's still true if both are.

// ---- CODE ----
console.log("true  || true  =", true || true);
console.log("true  || false =", true || false);
console.log("false || true  =", false || true);
console.log("false || false =", false || false);

const isAdmin = false;
const isOwner = true;
console.log("isAdmin =", isAdmin, "| isOwner =", isOwner);
console.log("isAdmin || isOwner =", isAdmin || isOwner);

if (isAdmin || isOwner) {
  console.log("The settings page can be opened");
} else {
  console.log("The settings page is closed");
}

// ---- OUTPUT ----
// true  || true  = true
// true  || false = true
// false || true  = true
// false || false = false
// isAdmin = false | isOwner = true
// isAdmin || isOwner = true
// The settings page can be opened

// ---- ANSWER ----
// || gives true if either side is true, and false only when both sides are false.
