/* =============================================================
   01-Basics-Variables / 03-scope-and-hoisting / Q06
   ============================================================= */

// ---- QUESTION ----
// What is variable shadowing?

// ---- EXPLANATION ----
// Declaring a variable in an inner scope with the same name as an outer one.
// Inside that inner scope the outer variable is hidden, and the outer value is
// untouched once you leave.
// Shadowing is legal and sometimes useful, but accidental shadowing makes code
// confusing - if you did not mean to hide the outer one, rename it.

// ---- CODE ----
let userStatus = "guest";
console.log("outer before block:", userStatus);

{
  let userStatus = "admin";         // shadows the outer one
  console.log("inside block:", userStatus);
}

console.log("outer after block:", userStatus);

// ---- OUTPUT ----
// outer before block: guest
// inside block: admin
// outer after block: guest

// ---- ANSWER ----
// An inner variable with the same name hides the outer one inside that scope
// only.
