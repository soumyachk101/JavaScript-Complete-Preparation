/* =============================================================
   13-Async-Promises / 05-async-await / Q18
   ============================================================= */

// ---- QUESTION ----
// Is there any difference between `return somePromise` and
// `return await somePromise`?

// ---- EXPLANATION ----
// For the caller the resolved value is the same, because an async function
// adopts a returned promise either way. The difference appears inside a
// try/catch: `return somePromise` hands the promise back before it settles, so a
// rejection escapes your local catch, while `return await somePromise` settles it
// first and your catch fires. Inside a try block, prefer `return await`.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, milliseconds);
  });
}

async function failingOperation() {
  await delay(20);
  throw new Error("operation failed");
}

async function usingPlainReturn() {
  try {
    return failingOperation();
  } catch (localError) {
    return "plain return caught it locally";
  }
}

async function usingReturnAwait() {
  try {
    return await failingOperation();
  } catch (localError) {
    return "return await caught it locally";
  }
}

async function compareBothShapes() {
  const plainOutcome = await usingPlainReturn().catch(function (escapedError) {
    return "plain return let it escape: " + escapedError.message;
  });
  console.log("plain return :", plainOutcome);

  const awaitedOutcome = await usingReturnAwait();
  console.log("return await :", awaitedOutcome);
}

compareBothShapes();

// ---- OUTPUT ----
// plain return : plain return let it escape: operation failed
// return await : return await caught it locally

// ---- ANSWER ----
// Both resolve to the same value, but only `return await` lets the surrounding
// try/catch see a rejection.
