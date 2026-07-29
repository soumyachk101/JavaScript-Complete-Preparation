/* =============================================================
   04-Conditionals / 04-ternary-operator / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the ternary (conditional) operator in JavaScript and what is its
// exact syntax?

// ---- EXPLANATION ----
// The ternary is the only operator in JavaScript that takes three operands.
// Syntax: `condition ? valueIfTrue : valueIfFalse`
// If the condition is true you get the first value, if false you get the second.
// It's an expression, so the result can be stored in a variable.
// Trap: forgetting the colon (:) causes a SyntaxError, both branches are required.

// ---- CODE ----
const userAge = 20;
console.log("userAge =", userAge);

const accessStatus = userAge >= 18 ? "allowed" : "blocked";
console.log("condition -> userAge >= 18 ->", userAge >= 18);
console.log("accessStatus =", accessStatus);

const smallAge = 12;
const smallStatus = smallAge >= 18 ? "allowed" : "blocked";
console.log("smallAge =", smallAge, "-> smallStatus =", smallStatus);

// ---- OUTPUT ----
// userAge = 20
// condition -> userAge >= 18 -> true
// accessStatus = allowed
// smallAge = 12 -> smallStatus = blocked

// ---- ANSWER ----
// Ternary syntax: condition ? valueIfTrue : valueIfFalse.
// It takes three operands and returns a value.
