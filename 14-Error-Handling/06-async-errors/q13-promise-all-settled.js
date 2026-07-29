/* =============================================================
   14-Error-Handling / 06-async-errors / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you wait for every promise and still see each individual failure?

// ---- EXPLANATION ----
// Promise.allSettled waits for all promises to settle and never rejects.
// It fulfils with one descriptor object per input, in input order.
// A successful entry looks like { status: "fulfilled", value }, and a failed one
// looks like { status: "rejected", reason }.
// So you always inspect result.status first, then read value or reason.

// ---- CODE ----
const delay = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

function checkService(serviceName, milliseconds, shouldFail) {
  return delay(milliseconds).then(() => {
    if (shouldFail) {
      throw new Error(serviceName + " health check failed");
    }
    return serviceName + " is healthy";
  });
}

async function main() {
  const settledResults = await Promise.allSettled([
    checkService("auth", 5, false),
    checkService("billing", 10, true),
    checkService("search", 15, true),
  ]);

  console.log("allSettled never rejects, entries:", settledResults.length);

  settledResults.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log("index", index, "fulfilled ->", result.value);
    } else {
      console.log("index", index, "rejected  ->", result.reason.message);
    }
  });
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// Promise.allSettled always fulfils with a status/value/reason descriptor for
// every input, so no failure is hidden by an earlier one.
