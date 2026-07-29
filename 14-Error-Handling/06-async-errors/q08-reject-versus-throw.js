/* =============================================================
   14-Error-Handling / 06-async-errors / Q08
   ============================================================= */

// ---- QUESTION ----
// Inside an async function, is returning Promise.reject(error) the same as
// throwing the error?

// ---- EXPLANATION ----
// Both produce a promise rejected with the same error object, so the caller
// cannot tell them apart: same constructor, same name, same message.
// throw is usually preferred because it reads like ordinary error handling and
// it stops the rest of the function immediately.
// return Promise.reject(...) also stops the function, but it is easy to write
// Promise.reject(...) without the return, which silently does nothing useful.

// ---- CODE ----
async function throwingVersion(accountId) {
  throw new Error("account locked: " + accountId);
}

async function rejectingVersion(accountId) {
  return Promise.reject(new Error("account locked: " + accountId));
}

async function describeFailure(operation, label) {
  try {
    await operation("ACC-9");
  } catch (error) {
    console.log(label, "-> name:", error.name, "| message:", error.message);
    console.log(label, "-> is an Error instance?", error instanceof Error);
  }
}

async function main() {
  await describeFailure(throwingVersion, "throw       ");
  await describeFailure(rejectingVersion, "Promise.reject");

  const missingReturn = async () => {
    Promise.reject(new Error("this rejection is discarded")).catch(() =>
      console.log("the forgotten promise had to be handled separately")
    );
    return "function resolved anyway";
  };
  console.log("without return:", await missingReturn());
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// throw and return Promise.reject give the caller an identical rejection; throw
// is clearer, and a Promise.reject without return does not fail the function.
