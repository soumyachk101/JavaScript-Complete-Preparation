/* =============================================================
   04-Conditionals / 01-if-basics / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a conditional statement in JavaScript, and how does a basic
// `if` statement decide whether to run its block of code?

// ---- EXPLANATION ----
// Conditional means a decision. It teaches a program to make choices.
// `if (condition) { ... }` -> if the condition is true the block runs, if false it's skipped.
// You can put any expression in the condition, JS converts it to a boolean.
// Beginner trap: skipping a block doesn't cause an error, the code quietly moves on.

// ---- CODE ----
const userAge = 20;
console.log("userAge =", userAge);

if (userAge >= 18) {
  console.log("Condition true -> block ran: adult user");
}

if (userAge >= 60) {
  console.log("This line will never print");
}

console.log("The line after the if always runs");

// ---- OUTPUT ----
// userAge = 20
// Condition true -> block ran: adult user
// The line after the if always runs

// ---- ANSWER ----
// if (condition) { ... } -> if the condition is true the block runs, otherwise it's skipped.
// If the condition is false there's no error, just the block is skipped.
