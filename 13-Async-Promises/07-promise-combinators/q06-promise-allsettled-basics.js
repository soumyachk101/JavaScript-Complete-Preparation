/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q06
   ============================================================= */

// ---- QUESTION ----
// What does Promise.allSettled return, and how is it different from
// Promise.all?

// ---- EXPLANATION ----
// Promise.allSettled waits for every promise to settle, whether it fulfills or
// rejects, and never rejects itself.
// It resolves with an array of description objects: fulfilled entries look like
// { status: "fulfilled", value } and failed ones like { status: "rejected",
// reason }.
// That means you always get one entry per input, in input order.
// Trap: an entry has either value or reason, never both, so reading .value on a
// rejected entry gives undefined.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(valueToResolve), milliseconds);
  });
}

function failAfter(milliseconds, errorMessage) {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error(errorMessage)), milliseconds);
  });
}

async function main() {
  const settledEntries = await Promise.allSettled([
    delay(40, "profile loaded"),
    failAfter(20, "avatar service down"),
    delay(60, "preferences loaded"),
  ]);

  console.log("entry count:", settledEntries.length);

  for (const entry of settledEntries) {
    console.log("status:", entry.status);
    console.log("  value :", entry.value);
    console.log("  reason:", entry.reason ? entry.reason.message : undefined);
  }
}

main();

// ---- OUTPUT ----

// ---- ANSWER ----
// Promise.allSettled always fulfills with one { status, value } or
// { status, reason } object per input, so a failure never hides the successes.
