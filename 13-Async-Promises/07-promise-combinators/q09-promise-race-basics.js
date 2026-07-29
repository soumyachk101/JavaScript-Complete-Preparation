/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q09
   ============================================================= */

// ---- QUESTION ----
// What does Promise.race settle with when several promises are given to it?

// ---- EXPLANATION ----
// Promise.race settles the same way as the first input promise to settle, and
// it copies that outcome exactly: fulfilled value or rejection reason.
// Only the winner matters; every other promise keeps running but its outcome is
// ignored.
// Below the delays are clearly separated, so the 30ms task always wins.
// Trap: "race" is about being first to SETTLE, not first to succeed - a fast
// rejection beats a slow fulfilment.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(valueToResolve), milliseconds);
  });
}

async function main() {
  const winnerValue = await Promise.race([
    delay(150, "slow-mirror"),
    delay(30, "fast-mirror"),
    delay(80, "medium-mirror"),
  ]);

  console.log("race winner:", winnerValue);
  console.log("the other two mirrors are still running, ignored");

  const singleValue = await Promise.race([delay(20, "only-one")]);
  console.log("race with one entry:", singleValue);
}

main();

// ---- OUTPUT ----

// ---- ANSWER ----
// Promise.race adopts the outcome of whichever promise settles first and ignores
// all the others.
