/* =============================================================
   14-Error-Handling / 07-defensive-code / Q18
   ============================================================= */

// ---- QUESTION ----
// `console.log(error.message)` alone is better than nothing - so what is
// still missing from a genuinely useful log line?

// ---- EXPLANATION ----
// The error message describes WHAT went wrong in general, but not WHICH
// operation was running or WHAT input triggered it this particular time -
// that context lives in your surrounding code, not inside the error object.
// A useful log line names the operation, includes the relevant input (or an
// id that identifies it), and only then the error's own name/message.
// The trap: two identical error messages from two different inputs are
// indistinguishable in the logs without that extra context - you cannot tell
// WHICH call actually failed.

// ---- CODE ----
function chargeCustomer(customerId, amountInCents) {
  if (amountInCents > 100000) {
    throw new Error("amount exceeds the per-transaction limit");
  }
  return "charged";
}

function processPayment(customerId, amountInCents) {
  try {
    return chargeCustomer(customerId, amountInCents);
  } catch (error) {
    // bare message: no idea which customer or which amount failed
    console.log("bare       :", error.message);
    // with context: operation, input, and the error itself
    console.log(
      `with context: chargeCustomer failed for customerId=${customerId} amountInCents=${amountInCents} -> ${error.name}: ${error.message}`
    );
    return null;
  }
}

processPayment("cust-88", 250000);

// ---- OUTPUT ----
// bare       : amount exceeds the per-transaction limit
// with context: chargeCustomer failed for customerId=cust-88 amountInCents=250000 -> Error: amount exceeds the per-transaction limit

// ---- ANSWER ----
// Log the operation name and the relevant input alongside error.name and
// error.message, so each log line can be traced back to exactly what ran.
