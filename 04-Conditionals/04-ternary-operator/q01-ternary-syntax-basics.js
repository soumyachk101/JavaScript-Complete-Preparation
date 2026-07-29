/* =============================================================
   04-Conditionals / 04-ternary-operator / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the ternary (conditional) operator in JavaScript and what is its
// exact syntax?

// ---- BEKKHA (Bangla) ----
// Ternary holo JavaScript-er ekmatro operator je tinta operand ney.
// Syntax: condition ? valueIfTrue : valueIfFalse
// Condition true hole prothom value pao, false hole dwitiyo value pao.
// Eta ekta expression, tai result-take variable-e rakha jay.
// Trap: colon ( : ) bhule gele SyntaxError hoy, dutoi branch lagbei.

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

// ---- UTTOR (short answer) ----
// Ternary syntax: condition ? valueIfTrue : valueIfFalse.
// Tinta operand ney ar ekta value return kore.
