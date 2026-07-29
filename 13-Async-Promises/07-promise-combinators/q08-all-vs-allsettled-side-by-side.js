/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q08
   ============================================================= */

// ---- QUESTION ----
// Given the same three tasks where one fails, what is the practical difference
// between Promise.all and Promise.allSettled?

// ---- EXPLANATION ----
// Promise.all is for "I need all of these or none of them" - it rejects on the
// first failure and gives you nothing else.
// Promise.allSettled is for "collect whatever worked and report the rest" - it
// always fulfills with a full report.
// Choose Promise.all when a missing piece makes the whole operation invalid, and
// Promise.allSettled for dashboards, batch jobs and cleanup work.
// Trap: wrapping Promise.allSettled in try/catch for the task failures is
// pointless, because it does not reject.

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

function buildTasks() {
  return [
    delay(30, "report-a"),
    failAfter(20, "report-b generator crashed"),
    delay(50, "report-c"),
  ];
}

async function main() {
  try {
    const allResults = await Promise.all(buildTasks());
    console.log("Promise.all resolved:", allResults);
  } catch (caughtError) {
    console.log("Promise.all       -> rejected with:", caughtError.message);
  }

  const settledEntries = await Promise.allSettled(buildTasks());
  const summaryLines = settledEntries.map((entry) =>
    entry.status === "fulfilled" ? "ok: " + entry.value : "failed: " + entry.reason.message
  );

  console.log("Promise.allSettled -> fulfilled, never threw");
  for (const summaryLine of summaryLines) {
    console.log("  " + summaryLine);
  }
}

main();

// ---- OUTPUT ----

// ---- ANSWER ----
// Promise.all throws away good results on the first failure; Promise.allSettled
// keeps every result and reports the failures alongside them.
