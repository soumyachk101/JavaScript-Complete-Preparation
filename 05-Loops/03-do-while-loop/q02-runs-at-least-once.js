/* =============================================================
   05-Loops / 03-do-while-loop / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the key difference between `while` and `do-while`?

// ---- EXPLANATION ----
// while  -> checks first, acts after. If the condition is false, it never runs.
// do-while -> acts first, checks after. It always runs AT LEAST ONCE.
// Below, both loops use the same false condition — the difference is clear.

// ---- CODE ----
let counterForWhile = 0;
let whileRunCount = 0;

while (counterForWhile > 5) {
  whileRunCount++;
}

let counterForDoWhile = 0;
let doWhileRunCount = 0;

do {
  doWhileRunCount++;
} while (counterForDoWhile > 5);

console.log("while ran:", whileRunCount, "times");
console.log("do-while ran:", doWhileRunCount, "times");

// ---- OUTPUT ----
// while ran: 0 times
// do-while ran: 1 times

// ---- ANSWER ----
// do-while always runs at least once, because the condition is checked afterward.
