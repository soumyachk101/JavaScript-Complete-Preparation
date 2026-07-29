/* =============================================================
   04-Conditionals / 01-if-basics / Q04
   ============================================================= */

// ---- QUESTION ----
// Are curly braces required after an `if`? If a single statement works
// without them, why do experienced developers still always write them?

// ---- EXPLANATION ----
// Curly braces are optional if the if is followed by ONLY ONE statement.
// Without braces, the if only takes control of the SINGLE statement right
// after it - line breaks or indentation don't play any role.
// Still, you should write braces: adding another line later causes a bug (see Q05).
// In a team codebase, not using braces is usually the first thing flagged in review.

// ---- CODE ----
const isLoggedIn = true;
const orderCount = 3;

if (isLoggedIn) console.log("Works fine without braces for one line");

if (isLoggedIn) {
  console.log("Also works with braces for one line, and it's safer");
}

if (orderCount > 0)
  console.log("Works even written on the next line, no braces needed");

console.log("This line is outside the if, it always runs");

// ---- OUTPUT ----
// Works fine without braces for one line
// Also works with braces for one line, and it's safer
// Works even written on the next line, no braces needed
// This line is outside the if, it always runs

// ---- ANSWER ----
// For a single statement, braces are optional, but always write them anyway.
// Because adding another line later silently introduces a bug.
