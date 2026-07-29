/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q07
   ============================================================= */

// ---- QUESTION ----
// If the try block returns, does finally still run - and can it change the
// value that was already returned?

// ---- EXPLANATION ----
// A return inside try does not leave immediately. The return value is
// evaluated and stored, then finally runs, then the function actually exits.
// So finally sees the return on its way out and can run any cleanup.
// Because the value was already evaluated, mutating a variable in finally
// does not change a primitive that was captured. The trap is expecting it to.

// ---- CODE ----
function loadPayload(shouldSucceed) {
  try {
    if (!shouldSucceed) {
      throw new Error("network unavailable");
    }
    return "payload";
  } catch (error) {
    return "fallback: " + error.message;
  } finally {
    console.log("finally ran before the value reached the caller");
  }
}

console.log("returned:", loadPayload(true));
console.log("returned:", loadPayload(false));

function valueCapturedBeforeFinally() {
  let statusReport = "ok";
  try {
    return statusReport;
  } finally {
    statusReport = "changed in finally";
    console.log("finally changed the variable to:", statusReport);
  }
}

console.log("but the caller still gets:", valueCapturedBeforeFinally());

// ---- OUTPUT ----
// finally ran before the value reached the caller
// returned: payload
// finally ran before the value reached the caller
// returned: fallback: network unavailable
// finally changed the variable to: changed in finally
// but the caller still gets: ok

// ---- ANSWER ----
// finally always runs before the function truly returns, yet the return value
// was already evaluated, so reassigning the variable in finally changes nothing.
