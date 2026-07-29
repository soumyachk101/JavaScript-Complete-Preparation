/* =============================================================
   05-Loops / 03-do-while-loop / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you retry an operation that sometimes fails, up to a maximum number
// of attempts?

// ---- EXPLANATION ----
// A retry always needs one real attempt before there is anything to retry, so
// do-while fits naturally.
// Two things end the loop: success, or reaching the maximum attempt count.
// The attempt limit is the safety counter — without it a permanently broken
// service would keep the loop running forever.
// Real-world use: network calls, database connections, file locks.

// ---- CODE ----
const attemptResultList = [false, false, true];
const maximumAttempts = 5;

function performFlakyOperation(attemptNumber) {
  // Deterministic stand-in for a service that fails twice then succeeds.
  return attemptResultList[attemptNumber - 1] === true;
}

let attemptNumber = 0;
let operationSucceeded = false;

do {
  attemptNumber++;
  operationSucceeded = performFlakyOperation(attemptNumber);
  console.log("attempt", attemptNumber, "succeeded:", operationSucceeded);
} while (!operationSucceeded && attemptNumber < maximumAttempts);

if (operationSucceeded) {
  console.log("operation completed after", attemptNumber, "attempts");
} else {
  console.log("giving up after", attemptNumber, "attempts");
}

// ---- OUTPUT ----
// attempt 1 succeeded: false
// attempt 2 succeeded: false
// attempt 3 succeeded: true
// operation completed after 3 attempts

// ---- ANSWER ----
// Attempt inside the do block and loop while the attempt failed AND the
// attempt count is still below the maximum.
