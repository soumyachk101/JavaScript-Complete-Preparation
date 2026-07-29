/* =============================================================
   05-Loops / 02-while-loop / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the syntax of a `while` loop and how does it differ from `for`?

// ---- EXPLANATION ----
// while (condition) { body } — only the condition sits in the header.
// The init must be written OUTSIDE the loop, and the update INSIDE the body.
// In for, all three parts live in one place; in while, they're scattered in
// three places — so it's easier to forget the update.

// ---- CODE ----
let attemptNumber = 1;              // init — outside

while (attemptNumber <= 3) {        // condition — in the header
  console.log("attempt:", attemptNumber);
  attemptNumber++;                  // update — inside
}

console.log("loop ended, attemptNumber is now:", attemptNumber);

// ---- OUTPUT ----
// attempt: 1
// attempt: 2
// attempt: 3
// loop ended, attemptNumber is now: 4

// ---- ANSWER ----
// while (condition) { body } — init outside, update inside.
