/* =============================================================
   05-Loops / 02-while-loop / Q09
   ============================================================= */

// ---- QUESTION ----
// What is the `while (true)` pattern and when is it useful?

// ---- EXPLANATION ----
// When the stopping condition becomes clear somewhere in the MIDDLE of the
// loop (not at the start), writing while (true) with a break inside makes
// it clearer.
// Danger: forgetting to break causes an infinite loop. So write the break
// line early.

// ---- CODE ----
const passwordAttempts = ["1234", "abcd", "correct-password"];
let attemptIndex = 0;

while (true) {
  const currentAttempt = passwordAttempts[attemptIndex];
  console.log("trying:", currentAttempt);

  if (currentAttempt === "correct-password") {
    console.log("login successful!");
    break;
  }

  attemptIndex++;
  if (attemptIndex >= passwordAttempts.length) {
    console.log("all attempts exhausted");
    break;
  }
}

// ---- OUTPUT ----
// trying: 1234
// trying: abcd
// trying: correct-password
// login successful!

// ---- ANSWER ----
// Use while (true) + break when the stopping condition is determined midway through.
