/* =============================================================
   14-Error-Handling / 05-custom-errors / Q16
   ============================================================= */

// ---- QUESTION ----
// A low-level error happened, but the code that catches it wants to throw a
// higher-level, more meaningful error - how do you keep the original error
// attached instead of throwing it away?

// ---- EXPLANATION ----
// ES2022 added a second argument to Error (and any subclass that forwards it):
// `new Error(message, { cause: originalError })`. The original error is kept
// on `.cause`, fully intact.
// This lets each layer of your code raise an error that makes sense AT THAT
// LAYER ("could not save the invoice") while still preserving the low-level
// detail ("ENOENT: no such file") for anyone who needs to dig deeper.
// The trap: forgetting `{ cause }` and just writing `new Error("could not
// save the invoice")` silently discards the original error and its stack.

// ---- CODE ----
function writeInvoiceToDisk() {
  throw new Error("ENOENT: no such file or directory");
}

function saveInvoice() {
  try {
    writeInvoiceToDisk();
  } catch (lowLevelError) {
    throw new Error("could not save the invoice", { cause: lowLevelError });
  }
}

try {
  saveInvoice();
} catch (error) {
  console.log("top-level message:", error.message);
  console.log("cause exists?    :", error.cause !== undefined);
  console.log("cause message    :", error.cause.message);
  console.log("cause is an Error?", error.cause instanceof Error);
}

// ---- OUTPUT ----
// top-level message: could not save the invoice
// cause exists?    : true
// cause message    : ENOENT: no such file or directory
// cause is an Error? true

// ---- ANSWER ----
// Pass `{ cause: originalError }` as the second argument to Error so the
// higher-level error keeps the low-level error attached on `.cause`.
