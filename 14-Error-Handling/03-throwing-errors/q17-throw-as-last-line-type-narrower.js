/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q17
   ============================================================= */

// ---- QUESTION ----
// A function checks a value with several `if` branches and returns early from
// each one - what does a `throw` on the final line accomplish?

// ---- EXPLANATION ----
// If every known case returns early, the only way to reach the last line is a
// case the function did not expect at all - an impossible/unhandled value.
// A `throw` there turns "silently falls through and returns undefined" into
// "fails loudly with a clear message", and it documents to future readers that
// every branch above is meant to be exhaustive.
// The trap: without that final throw, adding a new case somewhere else in the
// code (say, a new category) can silently produce `undefined` here instead of
// an obvious error pointing at the missing branch.

// ---- CODE ----
function describeHttpStatus(statusCode) {
  if (statusCode >= 200 && statusCode < 300) {
    return "success";
  }
  if (statusCode >= 400 && statusCode < 500) {
    return "client error";
  }
  if (statusCode >= 500 && statusCode < 600) {
    return "server error";
  }
  // every expected range has already returned by now - anything reaching
  // here is a status code this function was never taught about.
  throw new Error(`describeHttpStatus: unrecognised status code ${statusCode}`);
}

console.log(describeHttpStatus(204));
console.log(describeHttpStatus(404));
console.log(describeHttpStatus(503));

try {
  describeHttpStatus(101); // informational, outside every handled range
} catch (error) {
  console.log("caught:", error.message);
}

// ---- OUTPUT ----
// success
// client error
// server error
// caught: describeHttpStatus: unrecognised status code 101

// ---- ANSWER ----
// A trailing throw after exhaustive-looking if/return branches turns an
// unhandled case into a loud failure instead of a silent undefined.
