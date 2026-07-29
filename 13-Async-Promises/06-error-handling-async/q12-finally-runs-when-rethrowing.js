/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q12
   ============================================================= */

// ---- QUESTION ----
// Does finally still run when the catch block rethrows the error?

// ---- EXPLANATION ----
// Yes. finally runs after catch and before the rethrown error leaves the
// function, so cleanup happens even on the failing path.
// The order is try body -> catch body -> finally body -> error propagates.
// The trap is returning a value from finally: that return replaces the
// rethrown error entirely and silently converts a failure into a success.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function processBatch(batchName) {
  try {
    await delay(10);
    throw new Error("batch " + batchName + " is corrupt");
  } catch (error) {
    console.log("catch block ran for:", error.message);
    throw error;
  } finally {
    console.log("finally block ran even though the error was rethrown");
  }
}

async function processBatchWithReturnInFinally(batchName) {
  try {
    throw new Error("batch " + batchName + " is corrupt");
  } finally {
    return "finally swallowed the error";
  }
}

(async function main() {
  try {
    await processBatch("nightly");
  } catch (error) {
    console.log("caller still received:", error.message);
  }

  const swallowedResult = await processBatchWithReturnInFinally("weekly");
  console.log("return inside finally produced:", swallowedResult);
  console.log("never return from finally:", true);
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// finally always runs before a rethrown error propagates; a return statement
// inside finally cancels that error, so avoid returning from finally.
