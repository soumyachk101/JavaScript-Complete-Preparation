/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you rethrow an error with extra context without losing the original?

// ---- EXPLANATION ----
// Wrap it: create a new Error whose message explains the higher level
// operation and pass the original through the options object as
// { cause: originalError }.
// The caller can then read error.message for the business context and
// error.cause.message for the low level reason.
// The trap is throwing new Error(error.message) instead: the wrapper looks
// fine but the original error object, its type and its stack are gone.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function queryDatabase(tableName) {
  await delay(10);
  throw new Error("connection refused on table " + tableName);
}

async function loadInvoiceTotals() {
  try {
    return await queryDatabase("invoices");
  } catch (originalError) {
    throw new Error("loadInvoiceTotals failed", { cause: originalError });
  }
}

(async function main() {
  try {
    await loadInvoiceTotals();
  } catch (error) {
    console.log("wrapper message:", error.message);
    console.log("original message:", error.cause.message);
    console.log("cause is the original Error object:", error.cause instanceof Error);
  }
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// Throw a new Error with { cause: originalError } so the caller keeps both the
// high level context and the untouched original failure.
