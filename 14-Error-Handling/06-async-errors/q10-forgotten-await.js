/* =============================================================
   14-Error-Handling / 06-async-errors / Q10
   ============================================================= */

// ---- QUESTION ----
// What happens to your try/catch when you forget the await on an async call?

// ---- EXPLANATION ----
// Without await, the call only starts the work and returns a pending promise.
// The try block then finishes immediately, so when the promise rejects later
// there is no active try/catch left to catch it.
// The rejection does not disappear: it is still waiting for a handler, and if
// nothing ever attaches one it becomes an unhandled rejection.
// Adding the missing await puts the failure back inside the try/catch.

// ---- CODE ----
const delay = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

async function sendEmail(address) {
  await delay(10);
  throw new Error("smtp refused " + address);
}

async function main() {
  let forgottenPromise;

  try {
    forgottenPromise = sendEmail("ada@example.com");
    console.log("try block finished, nothing was caught here");
  } catch (error) {
    console.log("this catch never runs:", error.message);
  }

  await forgottenPromise.catch((error) =>
    console.log("the rejection was still pending, handled later:", error.message)
  );

  try {
    await sendEmail("grace@example.com");
  } catch (error) {
    console.log("with await the try/catch works:", error.message);
  }
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// A missing await lets the try block exit before the promise fails, so the catch
// is bypassed and the rejection is left looking for a handler.
