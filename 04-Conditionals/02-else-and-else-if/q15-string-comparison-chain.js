/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you compare string values through an `else if` chain, and what
// traps (case sensitivity, extra spaces, `=` vs `===`) should you watch for?

// ---- EXPLANATION ----
// Use `===` for string comparison, it matches both value and type.
// Trap 1: JS is case sensitive -> "Admin" and "admin" are different strings.
// Trap 2: extra spaces ("admin ") won't match, so use .trim().
// Trap 3: `=` is assignment, using it in a condition is a bug -- write `===`.
// Good practice: normalize the input first (trim + toLowerCase), then chain.

// ---- CODE ----
const rawInput = "  Admin ";
console.log("rawInput =", JSON.stringify(rawInput));

console.log("Direct compare (rawInput === 'admin'):", rawInput === "admin");

const userRole = rawInput.trim().toLowerCase();
console.log("Normalized userRole =", JSON.stringify(userRole));

if (userRole === "admin") {
  console.log("Access level: full");
} else if (userRole === "editor") {
  console.log("Access level: edit only");
} else if (userRole === "viewer") {
  console.log("Access level: read only");
} else {
  console.log("Access level: none (unknown role)");
}

console.log('"Admin" === "admin" ->', "Admin" === "admin");
console.log('"admin " === "admin" ->', "admin " === "admin");

// ---- OUTPUT ----
// rawInput = "  Admin "
// Direct compare (rawInput === 'admin'): false
// Normalized userRole = "admin"
// Access level: full
// "Admin" === "admin" -> false
// "admin " === "admin" -> false

// ---- ANSWER ----
// Always use === in a string chain; JS treats case and spaces strictly.
// Normalize input with .trim().toLowerCase() before comparing.
