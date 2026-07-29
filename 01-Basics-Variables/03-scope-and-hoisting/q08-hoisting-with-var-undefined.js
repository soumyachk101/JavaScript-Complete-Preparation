/* =============================================================
   01-Basics-Variables / 03-scope-and-hoisting / Q08
   ============================================================= */

// ---- QUESTION ----
// What exactly does this print?
//   console.log(itemCount); var itemCount = 5;

// ---- EXPLANATION ----
// It prints undefined, not 5 and not an error. JavaScript treats it as if the
// declaration `var itemCount;` had been moved to the top of the scope, leaving
// the assignment `itemCount = 5;` where you wrote it.
// So at the moment of the log, the variable exists but holds undefined.

// ---- CODE ----
console.log("before assignment:", itemCount);

var itemCount = 5;

console.log("after assignment:", itemCount);

// What the engine effectively sees:
// var itemCount;              <- hoisted declaration
// console.log(itemCount);     <- undefined
// itemCount = 5;              <- assignment stays put

// ---- OUTPUT ----
// before assignment: undefined
// after assignment: 5

// ---- ANSWER ----
// undefined - the declaration is hoisted but the assignment stays where it is.
