/* =============================================================
   14-Error-Handling / 06-async-errors / Q03
   ============================================================= */

// ---- QUESTION ----
// How does .catch handle a failure in a plain promise chain?

// ---- EXPLANATION ----
// .catch(handler) registers a handler for a rejection coming from anywhere
// above it in the chain. When a step rejects, every .then between the failure
// and the .catch is skipped.
// After the .catch handler runs and returns normally, the chain is considered
// recovered, so the .then calls after it run again.
// The trap: a chain with no .catch at all leaves an unhandled rejection.

// ---- CODE ----
function fetchInvoiceTotal(invoiceId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (invoiceId === "INV-404") {
        reject(new Error("invoice not found: " + invoiceId));
      } else {
        resolve(250);
      }
    }, 10);
  });
}

fetchInvoiceTotal("INV-001")
  .then((total) => console.log("first request total:", total))
  .catch((error) => console.log("this catch is skipped:", error.message))
  .then(() => fetchInvoiceTotal("INV-404"))
  .then((total) => console.log("this then is skipped, total:", total))
  .catch((error) => console.log("second catch handled:", error.message))
  .then(() => console.log("the chain continues after a handled rejection"));

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// .catch handles any rejection from earlier in the chain, skips the .then steps
// in between, and lets the chain carry on afterwards.
