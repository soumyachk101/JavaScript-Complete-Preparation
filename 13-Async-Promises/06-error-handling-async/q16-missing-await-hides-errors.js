/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q16
   ============================================================= */

// ---- QUESTION ----
// Why does try/catch fail to catch anything when you forget the await?

// ---- EXPLANATION ----
// Without await the async call only starts the work and returns a pending
// promise, so the try block exits successfully right away.
// When that promise rejects later, the try/catch is long gone and the
// rejection has no handler at all.
// The trap is that the code looks correct and even logs "no error" - the
// failure only shows up as an unhandledRejection warning somewhere else.

// ---- CODE ----
process.on("unhandledRejection", (reason) => {
  console.log("unhandledRejection escaped from:", reason.message);
});

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function chargeCard(amountDue) {
  await delay(10);
  throw new Error("card declined for amount " + amountDue);
}

async function withoutAwait() {
  try {
    chargeCard(50);
    console.log("try block finished with no error visible:", true);
  } catch (error) {
    console.log("this catch never runs:", error.message);
  }
}

async function withAwait() {
  try {
    await chargeCard(50);
  } catch (error) {
    console.log("with await the catch works:", error.message);
  }
}

(async function main() {
  await withoutAwait();
  await delay(40);
  await withAwait();
  console.log("await is what connects the rejection to the catch:", true);
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// A missing await lets the try block finish before the promise rejects, so the
// catch is skipped and the rejection becomes unhandled.
