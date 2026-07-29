/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q13
   ============================================================= */

// ---- QUESTION ----
// If an `if` has no braces, how many statements does it actually control, and
// why can indentation lie about the real block structure?

// ---- EXPLANATION ----
// Without braces, an if only controls ONE statement right after it.
// The other indented lines are actually outside the if, and they always run.
// Visually it looks like two lines are inside the if, but that's not true to JS.
// This kind of bug has caused huge real-world problems in production (Apple's
// infamous goto fail bug).
// Solution: always add { } so indentation and reality match.

// ---- CODE ----
const isAdmin = false;
console.log("isAdmin =", isAdmin);

console.log("--- Without braces (misleading indentation) ---");
if (isAdmin)
  console.log("Line 1: only this line is inside the if");
  console.log("Line 2: looks like it's inside, but it's actually outside -> always runs");

console.log("--- With braces (indentation matches reality) ---");
if (isAdmin) {
  console.log("Line 1: inside the if");
  console.log("Line 2: inside the if");
}
console.log("isAdmin was false so the braced block was fully skipped");

// ---- OUTPUT ----
// isAdmin = false
// --- Without braces (misleading indentation) ---
// Line 2: looks like it's inside, but it's actually outside -> always runs
// --- With braces (indentation matches reality) ---
// isAdmin was false so the braced block was fully skipped

// ---- ANSWER ----
// Without braces, an if only controls the one statement after it, the rest are outside.
// JS doesn't care about indentation, so always use { } to make the block explicit.
