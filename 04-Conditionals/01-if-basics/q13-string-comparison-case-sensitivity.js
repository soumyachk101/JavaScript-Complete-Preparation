/* =============================================================
   04-Conditionals / 01-if-basics / Q13
   ============================================================= */

// ---- QUESTION ----
// How does JavaScript compare two strings in an `if` condition, and why do
// "Admin" and "admin" fail to match?

// ---- EXPLANATION ----
// String comparison is case-sensitive - uppercase A and lowercase a are
// different characters.
// So `"Admin" === "admin"` is false, even though a human reads them as the
// same word.
// Solution: convert both sides with toLowerCase() (or toUpperCase()) before
// comparing.
// Another common bug: user input has extra spaces before/after.
// Using trim() to strip the spaces before comparing makes the match succeed.

// ---- CODE ----
const inputRole = "Admin";
const requiredRole = "admin";

console.log("inputRole === requiredRole ->", inputRole === requiredRole);

if (inputRole === requiredRole) {
  console.log("This line won't print, the case differs");
}

if (inputRole.toLowerCase() === requiredRole) {
  console.log("Comparing after toLowerCase() -> case-insensitive match");
}

const cityName = "  Kolkata  ";
console.log("Raw compare ->", cityName === "Kolkata");
console.log("After trim() ->", cityName.trim() === "Kolkata");

if (cityName.trim() === "Kolkata") {
  console.log("Match found after trimming the extra space");
}

// ---- OUTPUT ----
// inputRole === requiredRole -> false
// Comparing after toLowerCase() -> case-insensitive match
// Raw compare -> false
// After trim() -> true
// Match found after trimming the extra space

// ---- ANSWER ----
// String comparison is case-sensitive, so "Admin" and "admin" don't match.
// Apply toLowerCase() and trim() to user input before comparing it.
