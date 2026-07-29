/* =============================================================
   14-Error-Handling / 06-async-errors / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you turn a Promise.allSettled result array into a report of successes
// and failures?

// ---- EXPLANATION ----
// The descriptor array is a normal array, so filter and map do the work.
// Filter on status === "fulfilled" and map to result.value for the successes,
// filter on status === "rejected" and map to result.reason.message for the
// failures. Never map straight to result.reason and print it, because printing
// an error object leaks a stack trace.
// This pattern is how batch jobs report partial success.

// ---- CODE ----
const delay = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

function importRow(rowId, milliseconds, shouldFail) {
  return delay(milliseconds).then(() => {
    if (shouldFail) {
      throw new Error("row " + rowId + " has an invalid date");
    }
    return "row " + rowId + " imported";
  });
}

async function main() {
  const settledResults = await Promise.allSettled([
    importRow(1, 5, false),
    importRow(2, 10, true),
    importRow(3, 15, false),
    importRow(4, 20, true),
  ]);

  const successMessages = settledResults
    .filter((result) => result.status === "fulfilled")
    .map((result) => result.value);

  const failureMessages = settledResults
    .filter((result) => result.status === "rejected")
    .map((result) => result.reason.message);

  console.log("total rows   :", settledResults.length);
  console.log("succeeded    :", successMessages.length);
  console.log("failed       :", failureMessages.length);
  console.log("success list :", successMessages.join(" | "));
  console.log("failure list :", failureMessages.join(" | "));
  console.log("batch fully clean?", failureMessages.length === 0);
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// Filter the descriptors by status and map to value or reason.message to build a
// partial-success report from one allSettled call.
