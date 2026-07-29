/* =============================================================
   02-DataTypes / 01-types-overview / Q09
   ============================================================= */

// ---- QUESTION ----
// In what different situations does JavaScript hand you undefined?

// ---- EXPLANATION ----
// Five common ones: a declared but unassigned variable, a missing function
// argument, a function with no return, a missing object property, and an array
// index that does not exist.
// Recognising these on sight means you can trace an "undefined is not a
// function" error back to its real source quickly.

// ---- CODE ----
let notAssigned;
console.log("1) unassigned variable:", notAssigned);

function needsTwo(firstValue, secondValue) {
  return secondValue;
}
console.log("2) missing argument:", needsTwo("only one"));

function noReturn() {}
console.log("3) no return value:", noReturn());

const userProfile = { name: "Soumya" };
console.log("4) missing property:", userProfile.email);

const shortList = [10, 20];
console.log("5) index out of range:", shortList[5]);

// ---- OUTPUT ----
// 1) unassigned variable: undefined
// 2) missing argument: undefined
// 3) no return value: undefined
// 4) missing property: undefined
// 5) index out of range: undefined

// ---- ANSWER ----
// Unassigned variables, missing arguments, functions with no return, missing
// properties and out-of-range indexes all give undefined.
