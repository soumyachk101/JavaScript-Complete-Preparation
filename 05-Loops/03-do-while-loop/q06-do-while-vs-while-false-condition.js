/* =============================================================
   05-Loops / 03-do-while-loop / Q06
   ============================================================= */

// ---- QUESTION ----
// What is the difference between do-while and while when the condition is
// already false before the loop starts?

// ---- EXPLANATION ----
// A while loop tests the condition BEFORE the body, so a condition that is
// false from the very start means the body never runs — zero iterations.
// A do-while loop tests the condition AFTER the body, so the body always runs
// one time before the first test — at least one iteration, always.
// Real-world use: asking a user for something must happen once before you can
// possibly know whether the answer was good enough to stop.

// ---- CODE ----
const startingBalance = 0;

let whileLoopRunCount = 0;
let whileBalance = startingBalance;
while (whileBalance > 0) {
  whileLoopRunCount++;
  console.log("while body ran, balance:", whileBalance);
  whileBalance--;
}
console.log("while loop total runs:", whileLoopRunCount);

let doWhileRunCount = 0;
let doWhileBalance = startingBalance;
do {
  doWhileRunCount++;
  console.log("do-while body ran, balance:", doWhileBalance);
  doWhileBalance--;
} while (doWhileBalance > 0);
console.log("do-while loop total runs:", doWhileRunCount);

// ---- OUTPUT ----
// while loop total runs: 0
// do-while body ran, balance: 0
// do-while loop total runs: 1

// ---- ANSWER ----
// With a condition that is false at the start, while runs zero times but
// do-while still runs its body exactly once.
