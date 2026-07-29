/* =============================================================
   01-Basics-Variables / 03-scope-and-hoisting / Q07
   ============================================================= */

// ---- QUESTION ----
// What is hoisting?

// ---- EXPLANATION ----
// Before running any code, JavaScript scans the scope and registers every
// declaration it finds. So declarations are known from the very first line,
// even if you wrote them lower down.
// The catch: for var, only the declaration is hoisted, not the assigned value.
// That is why you get undefined rather than an error.

// ---- CODE ----
console.log("reading var before its line:", typeof plannedValue);

var plannedValue = 10;

console.log("reading var after its line:", plannedValue);

// ---- OUTPUT ----
// reading var before its line: undefined
// reading var after its line: 10

// ---- ANSWER ----
// Declarations are registered before execution; for var the value is not, so
// early reads give undefined.
