/* =============================================================
   05-Loops / 01-for-loop / Q05
   ============================================================= */

// ---- QUESTION ----
// When exactly does `i++` (the update expression) run — before or after the body?

// ---- EXPLANATION ----
// The update runs AFTER the body finishes, then the condition is checked
// again. So on the first iteration, the counter still holds the value that
// was given in the init. Misunderstanding this causes off-by-one bugs.

// ---- CODE ----
for (let attempt = 0; attempt < 3; attempt++) {
  console.log("start of body, attempt =", attempt);
  console.log("end of body, attempt =", attempt, "(update hasn't run yet)");
}

// ---- OUTPUT ----
// start of body, attempt = 0
// end of body, attempt = 0 (update hasn't run yet)
// start of body, attempt = 1
// end of body, attempt = 1 (update hasn't run yet)
// start of body, attempt = 2
// end of body, attempt = 2 (update hasn't run yet)

// ---- ANSWER ----
// The update runs after the body, before the next condition check.
