/* =============================================================
   01-Basics-Variables / 04-naming-and-values / Q02
   ============================================================= */

// ---- QUESTION ----
// Is JavaScript case sensitive when it comes to names?

// ---- EXPLANATION ----
// Completely. userAge, UserAge and USERAGE are three separate variables, and
// the same applies to function and property names.
// This is a common source of "but I declared it!" bugs, especially with
// built-ins: Math.random() works, math.random() throws.

// ---- CODE ----
const userAge = 25;
const UserAge = 30;
const USERAGE = 35;

console.log("three different variables:", userAge, UserAge, USERAGE);

console.log("Math.random type:", typeof Math.random);

try {
  console.log(math.random());
} catch (error) {
  console.log("lowercase math:", error.constructor.name);
}

// ---- OUTPUT ----
// three different variables: 25 30 35
// Math.random type: function
// lowercase math: ReferenceError

// ---- ANSWER ----
// Yes - names differing only in case are entirely different identifiers.
