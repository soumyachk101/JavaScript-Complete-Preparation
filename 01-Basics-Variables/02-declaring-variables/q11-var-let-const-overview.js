/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q11
   ============================================================= */

// ---- QUESTION ----
// What are the three ways to declare a variable in JavaScript, and which one
// should you reach for first?

// ---- EXPLANATION ----
// var is the old ES5 way, let and const came with ES6.
// The modern rule is simple: start with const. If the value has to change
// later, switch that one to let. Do not use var in new code at all.
// Reason: const documents intent (this never gets reassigned) and both const
// and let are block scoped, which prevents a whole class of bugs.

// ---- CODE ----
var oldStyleCounter = 1;          // avoid in new code
let currentScore = 0;             // will change later
const maximumScore = 100;         // never changes

currentScore = 45;

console.log("oldStyleCounter:", oldStyleCounter);
console.log("currentScore:", currentScore);
console.log("maximumScore:", maximumScore);

// ---- OUTPUT ----
// oldStyleCounter: 1
// currentScore: 45
// maximumScore: 100

// ---- ANSWER ----
// var, let and const. Default to const, use let when the value must change,
// and avoid var.
