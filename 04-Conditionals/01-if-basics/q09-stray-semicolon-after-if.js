/* =============================================================
   04-Conditionals / 01-if-basics / Q09
   ============================================================= */

// ---- QUESTION ----
// What does an accidental semicolon do in `if (isReady); { ... }`, and why
// does the block still run even when the condition is false?

// ---- EXPLANATION ----
// Writing `if (isReady);` makes the semicolon itself the body of the if - an
// empty statement.
// The curly-brace block after it is no longer connected to the if, it's a
// separate standalone block, so it always runs.
// No error or warning appears, which makes this bug hard to find.
// Rule: never put a semicolon right after an if's parentheses.

// ---- CODE ----
const isReady = false;
console.log("isReady =", isReady);

if (isReady);
{
  console.log("BUG: this block always runs, it's not connected to the if");
}

if (isReady) {
  console.log("This line won't print, because isReady is false");
}

console.log("Last line");

// ---- OUTPUT ----
// isReady = false
// BUG: this block always runs, it's not connected to the if
// Last line

// ---- ANSWER ----
// A semicolon right after if(...) makes an empty statement the body.
// The following block then becomes an independent block, running regardless of the condition.
