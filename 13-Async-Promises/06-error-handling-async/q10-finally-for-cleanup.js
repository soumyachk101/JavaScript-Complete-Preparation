/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q10
   ============================================================= */

// ---- QUESTION ----
// Why put cleanup code in a finally block instead of after the try/catch?

// ---- EXPLANATION ----
// finally runs on every exit path: normal completion, a caught error, and an
// error that is rethrown out of the function.
// That makes it the right place to release a resource, close a handle or hide
// a loading spinner exactly once.
// The trap is writing the cleanup only in the success path, so a failure
// leaves the connection open or the spinner spinning forever.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

let openConnectionCount = 0;

async function runQuery(shouldFail) {
  openConnectionCount = openConnectionCount + 1;
  console.log("connection opened, open count:", openConnectionCount);
  try {
    await delay(10);
    if (shouldFail) {
      throw new Error("query timed out");
    }
    return "rows loaded";
  } finally {
    openConnectionCount = openConnectionCount - 1;
    console.log("finally closed the connection, open count:", openConnectionCount);
  }
}

(async function main() {
  console.log("success path result:", await runQuery(false));

  try {
    await runQuery(true);
  } catch (error) {
    console.log("failure path caught:", error.message);
  }

  console.log("no connection leaked:", openConnectionCount === 0);
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// finally runs whether the try block succeeds, throws or rethrows, so cleanup
// there is guaranteed and never leaks a resource on the failure path.
