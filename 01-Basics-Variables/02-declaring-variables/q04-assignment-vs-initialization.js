/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q04
   ============================================================= */

// ---- QUESTION ----
// What is the difference between initialization and assignment?

// ---- EXPLANATION ----
// Initialization = giving the first value WHEN the variable is created
// (let score = 0).
// Assignment = giving a new value at some point later (score = 10).
// Initialization happens only once, assignment can happen as many times
// as needed.
// For const, initialization is MANDATORY, because assignment can't happen
// later -- which is why you can't declare a const and leave it empty.

// ---- CODE ----
let matchScore = 0; // initialization
console.log("After initialization, matchScore =", matchScore);

matchScore = 4; // assignment
console.log("After first assignment, matchScore =", matchScore);

matchScore = matchScore + 2; // assignment using the old value
console.log("After second assignment, matchScore =", matchScore);

let playerName;
console.log("Declared without initialization:", playerName);
playerName = "Soumya";
console.log("Assigned later:", playerName);

// ---- OUTPUT ----
// After initialization, matchScore = 0
// After first assignment, matchScore = 4
// After second assignment, matchScore = 6
// Declared without initialization: undefined
// Assigned later: Soumya

// ---- ANSWER ----
// Initialization is giving the first value, assignment is changing the
// value later.
