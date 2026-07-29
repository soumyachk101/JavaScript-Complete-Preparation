/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q04
   ============================================================= */

// ---- QUESTION ----
// What is the difference between initialization and assignment?

// ---- BEKKHA (Bangla) ----
// Initialization = variable toirir SOMOY prothom value deoa (let score = 0).
// Assignment = pore kono ek somoy notun value deoa (score = 10).
// Initialization ek bar-i hoy, assignment jotobar khushi.
// const-er khetre initialization BADHYOTAMULOK, karon pore assignment kora
// jabe na -- ei karone const declare kore fanka rakha jay na.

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

// ---- UTTOR (short answer) ----
// Initialization prothom bar value deoa, assignment pore value badlano.
