/* =============================================================
   14-Error-Handling / 06-async-errors / Q15
   ============================================================= */

// ---- QUESTION ----
// What does Promise.any give you, and what error appears when every promise
// rejects?

// ---- EXPLANATION ----
// Promise.any fulfils with the first promise that succeeds and ignores any
// rejections before it, which is the opposite of Promise.all.
// If every promise rejects, it rejects with an AggregateError whose .errors
// array holds all the individual errors, in input order.
// The trap is reading error.message there: the useful detail lives in
// error.errors, not in the summary message.

// ---- CODE ----
const delay = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

function mirrorDownload(region, milliseconds, shouldFail) {
  return delay(milliseconds).then(() => {
    if (shouldFail) {
      throw new Error("mirror " + region + " refused the connection");
    }
    return "downloaded from " + region;
  });
}

async function main() {
  const firstSuccess = await Promise.any([
    mirrorDownload("eu", 5, true),
    mirrorDownload("us", 10, false),
    mirrorDownload("ap", 15, false),
  ]);
  console.log("Promise.any fulfilled with:", firstSuccess);

  try {
    await Promise.any([
      mirrorDownload("eu", 5, true),
      mirrorDownload("us", 10, true),
    ]);
  } catch (error) {
    console.log("every mirror failed, error name:", error.name);
    console.log("is it an AggregateError?", error instanceof AggregateError);
    console.log("collected count:", error.errors.length);
    error.errors.forEach((individualError, index) => {
      console.log("  error", index, "->", individualError.message);
    });
  }
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// Promise.any resolves with the first success and, only if all inputs reject,
// fails with an AggregateError whose .errors array holds every reason.
