/* =============================================================
   05-Loops / 02-while-loop / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you combine two stop conditions with && — keep trying while attempts
// remain AND the item has not been found yet?

// ---- EXPLANATION ----
// With && the loop continues only while both parts are true, so it ends as soon
// as either one turns false. That gives two separate exits from one condition:
// success (the flag flips) or exhaustion (the attempt budget runs out).
// After the loop, check the flag to tell the two endings apart — the loop itself
// does not record which one happened.
// Real-world use: retrying a network call a limited number of times.

// ---- CODE ----
const serverResponses = ["timeout", "timeout", "ok", "ok"];
const maxAttempts = 5;

let attemptNumber = 0;
let requestSucceeded = false;

while (attemptNumber < maxAttempts && requestSucceeded === false) {
  const currentResponse = serverResponses[attemptNumber];
  attemptNumber++;
  console.log("attempt", attemptNumber, "got:", currentResponse);
  if (currentResponse === "ok") {
    requestSucceeded = true;
  }
}

console.log("succeeded:", requestSucceeded, "| attempts used:", attemptNumber);

// Same loop against a server that never answers correctly.
const brokenResponses = ["timeout", "timeout", "timeout", "timeout", "timeout"];
let brokenAttempt = 0;
let brokenSucceeded = false;

while (brokenAttempt < maxAttempts && brokenSucceeded === false) {
  if (brokenResponses[brokenAttempt] === "ok") {
    brokenSucceeded = true;
  }
  brokenAttempt++;
}

console.log("broken run succeeded:", brokenSucceeded, "| attempts used:", brokenAttempt);

// ---- OUTPUT ----
// attempt 1 got: timeout
// attempt 2 got: timeout
// attempt 3 got: ok
// succeeded: true | attempts used: 3
// broken run succeeded: false | attempts used: 5

// ---- ANSWER ----
// while (attemptNumber < maxAttempts && found === false) runs only while both
// hold, so it exits on success or when the attempt budget is spent.
