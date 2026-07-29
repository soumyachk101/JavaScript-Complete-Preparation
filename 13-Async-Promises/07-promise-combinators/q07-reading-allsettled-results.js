/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q07
   ============================================================= */

// ---- QUESTION ----
// How do you split a Promise.allSettled results array into successful values
// and error messages?

// ---- EXPLANATION ----
// Filter the entries by their status field, then map to the piece you want.
// Fulfilled entries expose .value and rejected entries expose .reason, which is
// usually an Error whose .message is the stable string to log.
// Keeping the original index is useful when you need to know which input failed.
// Trap: mapping before filtering produces undefined holes, so always filter on
// status first.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(valueToResolve), milliseconds);
  });
}

function failAfter(milliseconds, errorMessage) {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error(errorMessage)), milliseconds);
  });
}

async function main() {
  const settledEntries = await Promise.allSettled([
    delay(30, "orders"),
    failAfter(20, "inventory timed out"),
    delay(50, "invoices"),
    failAfter(10, "shipping api 500"),
  ]);

  const successfulValues = settledEntries
    .filter((entry) => entry.status === "fulfilled")
    .map((entry) => entry.value);

  const failureMessages = settledEntries
    .filter((entry) => entry.status === "rejected")
    .map((entry) => entry.reason.message);

  const failedIndexes = settledEntries
    .map((entry, entryIndex) => (entry.status === "rejected" ? entryIndex : -1))
    .filter((entryIndex) => entryIndex !== -1);

  console.log("successful values:", successfulValues);
  console.log("failure messages :", failureMessages);
  console.log("failed indexes   :", failedIndexes);
  console.log("success rate     :", successfulValues.length + "/" + settledEntries.length);
}

main();

// ---- OUTPUT ----

// ---- ANSWER ----
// Filter the entries on entry.status, then map fulfilled ones to .value and
// rejected ones to .reason.message.
