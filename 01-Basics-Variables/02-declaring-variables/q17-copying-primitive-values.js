/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q17
   ============================================================= */

// ---- QUESTION ----
// When you copy a number or string from one variable to another, are the two
// variables linked?

// ---- EXPLANATION ----
// No. Primitives (number, string, boolean, null, undefined, symbol, bigint)
// are copied by VALUE - the second variable gets its own independent copy.
// Changing one has no effect on the other. Objects and arrays behave
// differently, which is the next question.

// ---- CODE ----
let originalScore = 50;
let copiedScore = originalScore;

copiedScore = 90;

console.log("originalScore:", originalScore);
console.log("copiedScore:", copiedScore);

let originalName = "Soumya";
let copiedName = originalName;
copiedName = "Rahul";

console.log("originalName:", originalName, "| copiedName:", copiedName);

// ---- OUTPUT ----
// originalScore: 50
// copiedScore: 90
// originalName: Soumya | copiedName: Rahul

// ---- ANSWER ----
// Primitives are copied by value, so the two variables are completely
// independent.
