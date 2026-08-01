/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q14
   ============================================================= */

// ---- QUESTION ----
// What does Promise.any reject with when every promise you gave it fails, and
// how do you read the individual reasons?

// ---- EXPLANATION ----
// Promise.any resolves with the first promise that succeeds. If all of them
// reject, there is no single reason to report, so it rejects with an
// AggregateError that carries every reason at once.
// The reasons live on error.errors, an array in the same order as the input.
// The trap is treating it like a normal error and reading only error.message -
// that message is a generic summary, and the detail is in error.errors.

// ---- CODE ----
function failingRequest(serviceName, reasonText) {
  return Promise.reject(new Error(`${serviceName}: ${reasonText}`));
}

async function fetchFromAnyMirror() {
  try {
    const firstSuccess = await Promise.any([
      failingRequest("primary", "connection refused"),
      failingRequest("backup", "timed out"),
      failingRequest("archive", "404 not found"),
    ]);
    console.log("never reached:", firstSuccess);
  } catch (error) {
    console.log("name        :", error.name);
    console.log("constructor :", error.constructor.name);
    console.log("reason count:", error.errors.length);
    error.errors.forEach((reason, index) => {
      console.log(`  reason ${index}:`, reason.message);
    });
  }
}

fetchFromAnyMirror();

// ---- OUTPUT ----
// name        : AggregateError
// constructor : AggregateError
// reason count: 3
//   reason 0: primary: connection refused
//   reason 1: backup: timed out
//   reason 2: archive: 404 not found

// ---- ANSWER ----
// When every input rejects, Promise.any rejects with an AggregateError whose
// .errors array holds each individual reason in input order.
