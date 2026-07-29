/* =============================================================
   05-Loops / 04-break-continue / Q15
   ============================================================= */

// ---- QUESTION ----
// How do break and continue behave inside a do...while loop?

// ---- EXPLANATION ----
// break leaves the do...while loop immediately, exactly as it does elsewhere.
// continue is the tricky one: it jumps straight to the while condition test at
// the bottom, skipping the rest of the body. If the counter is updated at the
// end of the body, continue skips that update and the loop never ends.
// The safe habit is to update the counter before any continue can run.
// Real-world use: retry loops that must run at least once before checking again.

// ---- CODE ----
let attemptNumber = 0;
const attemptResultList = ["timeout", "timeout", "success", "ignored"];

do {
  const currentResult = attemptResultList[attemptNumber];
  attemptNumber++;                      // updated before any continue

  if (currentResult === "timeout") {
    console.log("attempt", attemptNumber, "timed out, trying again");
    continue;
  }

  console.log("attempt", attemptNumber, "returned:", currentResult);
  break;
} while (attemptNumber < attemptResultList.length);

console.log("total attempts made:", attemptNumber);

// ---- OUTPUT ----
// attempt 1 timed out, trying again
// attempt 2 timed out, trying again
// attempt 3 returned: success
// total attempts made: 3

// ---- ANSWER ----
// break exits the loop at once, and continue jumps to the while condition, so
// the counter must be updated before the continue runs.
