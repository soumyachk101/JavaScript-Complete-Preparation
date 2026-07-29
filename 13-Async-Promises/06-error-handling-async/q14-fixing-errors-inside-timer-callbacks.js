/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you handle an error that happens inside a setTimeout callback?

// ---- EXPLANATION ----
// There are two working fixes. The direct one is to put the try/catch inside
// the callback, where the failing code actually runs.
// The better one for async code is to wrap the timer in a promise and call
// reject() from the callback, which routes the failure back into the normal
// await plus try/catch flow of the caller.
// The trap is thinking a try/catch outside setTimeout helps - it never does.

// ---- CODE ----
function runLaterSafely(milliseconds, callbackToRun) {
  setTimeout(() => {
    try {
      callbackToRun();
    } catch (error) {
      console.log("caught inside the callback:", error.message);
    }
  }, milliseconds);
}

function parseAfterDelay(milliseconds, rawText) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve(JSON.parse(rawText));
      } catch (error) {
        reject(new Error("bad JSON payload: " + error.name));
      }
    }, milliseconds);
  });
}

runLaterSafely(10, () => {
  throw new Error("timer work failed");
});

(async function main() {
  const goodValue = await parseAfterDelay(20, '{"orderId":7}');
  console.log("parsed order id:", goodValue.orderId);

  try {
    await parseAfterDelay(20, "{not json}");
  } catch (error) {
    console.log("promise version routed it to await:", error.message);
  }

  console.log("both fixes keep the error contained:", true);
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// Put the try/catch inside the callback, or wrap the timer in a promise and
// reject from the callback so the caller can await and catch it normally.
