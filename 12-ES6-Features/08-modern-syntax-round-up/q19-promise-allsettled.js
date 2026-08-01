/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q19
   ============================================================= */

// ---- QUESTION ----
// Given a mix of a resolving and a rejecting promise, how does
// `Promise.allSettled()` report the outcome of each, and how does that
// differ from `Promise.all()`'s short-circuit-on-first-rejection behavior?

// ---- EXPLANATION ----
// `Promise.allSettled()` waits for every promise to finish, no matter
// whether it fulfills or rejects, and resolves with an array describing
// each outcome: `{status: "fulfilled", value}` for successes and
// `{status: "rejected", reason}` for failures. `Promise.all()` instead
// rejects immediately as soon as ANY promise rejects, discarding info about
// the others. `allSettled` is the right tool when you want results for
// every promise regardless of individual failures.

// ---- CODE ----
const resolvingPromise = Promise.resolve("fetched user data");
const rejectingPromise = Promise.reject(new Error("network timeout"));

(async () => {
  const settledResults = await Promise.allSettled([
    resolvingPromise,
    rejectingPromise,
  ]);
  console.log("Promise.allSettled results:");
  for (const result of settledResults) {
    if (result.status === "fulfilled") {
      console.log("  fulfilled ->", result.value);
    } else {
      console.log("  rejected  ->", result.reason.message);
    }
  }

  try {
    await Promise.all([resolvingPromise, Promise.reject(new Error("network timeout"))]);
  } catch (error) {
    console.log("Promise.all short-circuits and rejects with:", error.message);
  }
})();

// ---- OUTPUT ----
// Promise.allSettled results:
//   fulfilled -> fetched user data
//   rejected  -> network timeout
// Promise.all short-circuits and rejects with: network timeout

// ---- ANSWER ----
// `Promise.allSettled()` always waits for and reports every promise's
// outcome, while `Promise.all()` rejects immediately on the first rejection.
