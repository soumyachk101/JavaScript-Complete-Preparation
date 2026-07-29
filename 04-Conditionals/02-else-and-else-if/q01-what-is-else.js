/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the `else` block in JavaScript, and when exactly does it run?

// ---- EXPLANATION ----
// `else` is if's backup path. When the if's condition is false, the else block runs.
// Between if and else, exactly ONE block runs, never both.
// else has no condition of its own, so writing `else ()` causes a SyntaxError.
// Beginner trap: with only an if, nothing happens for the false case, it silently skips.
// With an else, you're guaranteed that some message always prints.

// ---- CODE ----
const userAge = 15;
console.log("userAge =", userAge);

if (userAge >= 18) {
  console.log("if block ran: adult");
} else {
  console.log("else block ran: minor");
}

const totalPrice = 900;
console.log("totalPrice =", totalPrice);

if (totalPrice >= 1000) {
  console.log("You get free delivery");
} else {
  console.log("Delivery charge applies");
}

console.log("The line after if/else always runs");

// ---- OUTPUT ----
// userAge = 15
// else block ran: minor
// totalPrice = 900
// Delivery charge applies
// The line after if/else always runs

// ---- ANSWER ----
// The else block only runs when the if's condition is false.
// Exactly one of if or else runs, never both.
