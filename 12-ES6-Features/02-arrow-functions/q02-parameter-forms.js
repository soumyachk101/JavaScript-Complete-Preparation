/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q02
   ============================================================= */

// ---- QUESTION ----
// What are the three parameter forms an arrow function can use, and when are
// the parentheses optional?

// ---- EXPLANATION ----
// Zero parameters must be written as an empty pair of parentheses: () => ...
// Exactly one parameter may drop the parentheses: name => ... is the same as
// (name) => ...
// Two or more parameters always need parentheses: (first, second) => ...
// The parentheses became optional purely to keep one-argument callbacks short.
// The trap: the moment you add a default value, a destructuring pattern or a
// rest parameter, the parentheses are required again even for one parameter.

// ---- CODE ----
const currentYear = () => 2024;
const shoutSingle = name => name.toUpperCase();
const shoutParens = (name) => name.toUpperCase();
const joinNames = (firstName, lastName) => firstName + " " + lastName;
const firstOfMany = (...allScores) => allScores[0];

console.log("zero params      :", currentYear());
console.log("one, no parens   :", shoutSingle("ada"));
console.log("one, with parens :", shoutParens("ada"));
console.log("two params       :", joinNames("Grace", "Hopper"));
console.log("rest needs parens:", firstOfMany(88, 92, 75));

// ---- OUTPUT ----
// zero params      : 2024
// one, no parens   : ADA
// one, with parens : ADA
// two params       : Grace Hopper
// rest needs parens: 88

// ---- ANSWER ----
// Zero and multi-parameter arrows always need parentheses; only a single plain
// parameter may skip them.
