/* =============================================================
   04-Conditionals / 04-ternary-operator / Q09
   ============================================================= */

// ---- QUESTION ----
// What happens to readability when you nest a ternary inside the TRUE branch of
// another ternary, and how can you make it clearer?

// ---- EXPLANATION ----
// Putting a ternary inside the TRUE branch of another creates nesting, which is hard to read.
// The result comes out correctly, but people struggle to tell which branch is which.
// Solution: add parentheses, or break it apart into if/else.
// Rule of thumb: if nesting goes beyond two levels, switch to if/else.

// ---- CODE ----
const isLoggedIn = true;
const userRole = "admin";

// Hard to read version
const dashboardHard = isLoggedIn ? (userRole === "admin" ? "admin panel" : "user panel") : "login page";
console.log("nested ternary ->", dashboardHard);

// Clear version with if / else
let dashboardClear;
if (!isLoggedIn) {
  dashboardClear = "login page";
} else if (userRole === "admin") {
  dashboardClear = "admin panel";
} else {
  dashboardClear = "user panel";
}
console.log("if / else      ->", dashboardClear);
console.log("same result?", dashboardHard === dashboardClear);

// ---- OUTPUT ----
// nested ternary -> admin panel
// if / else      -> admin panel
// same result? true

// ---- ANSWER ----
// A nested ternary works, but it becomes hard to read.
// Add parentheses, or rewrite it as if/else.
