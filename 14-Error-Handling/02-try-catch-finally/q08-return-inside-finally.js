/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q08
   ============================================================= */

// ---- QUESTION ----
// What happens when finally itself contains a return statement?

// ---- EXPLANATION ----
// A return inside finally wins. It replaces whatever the try or catch block
// was about to return, and it even discards an error that was propagating.
// That makes it one of the nastiest silent bugs in JavaScript: the failure
// disappears and the caller receives a perfectly normal looking value.
// The rule: never return (or break, or continue) from a finally block.

// ---- CODE ----
function returnOverriddenByFinally() {
  try {
    return "value from try";
  } finally {
    return "value from finally";
  }
}

function errorSwallowedByFinally() {
  try {
    throw new Error("the real failure nobody will ever see");
  } finally {
    return "looks successful";
  }
}

function safeVersion() {
  try {
    throw new Error("the real failure");
  } finally {
    console.log("finally does cleanup only, no return here");
  }
}

console.log("override result:", returnOverriddenByFinally());
console.log("swallowed result:", errorSwallowedByFinally());

try {
  safeVersion();
} catch (error) {
  console.log("safe version still reports:", error.message);
}

// ---- OUTPUT ----
// override result: value from finally
// swallowed result: looks successful
// finally does cleanup only, no return here
// safe version still reports: the real failure

// ---- ANSWER ----
// A return in finally overrides the try or catch result and even cancels a
// thrown error, so keep finally free of return statements.
