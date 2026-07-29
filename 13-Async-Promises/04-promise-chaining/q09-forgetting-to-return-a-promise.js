/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q09
   ============================================================= */

// ---- QUESTION ----
// What goes wrong when a .then callback starts asynchronous work but forgets
// to return the promise for it?

// ---- EXPLANATION ----
// Without the return, the chain does not know about the pending work, so it
// resolves with undefined right away and the next link runs too early.
// The forgotten work still happens, but it lands after the chain has already
// moved on, so results arrive in the wrong order.
// The trap is that this looks correct in the source: the async call is right
// there in the handler, only the return keyword is missing.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function slowWork(labelForLogs) {
  return delay(20).then(() => {
    console.log("[" + labelForLogs + "] slow work finished");
    return "slow result";
  });
}

function runBrokenChain() {
  return Promise.resolve()
    .then(() => {
      slowWork("broken"); // the return statement is missing on purpose
    })
    .then((receivedValue) => {
      console.log("[broken] next handler received:", receivedValue);
    });
}

function runFixedChain() {
  return Promise.resolve()
    .then(() => {
      return slowWork("fixed");
    })
    .then((receivedValue) => {
      console.log("[fixed] next handler received:", receivedValue);
    });
}

(async function main() {
  await runBrokenChain();
  await delay(60);
  console.log("----");
  await runFixedChain();
})().catch((caughtError) => console.log("unexpected error:", caughtError.message));

// ---- OUTPUT ----
// [broken] next handler received: undefined
// [broken] slow work finished
// ----
// [fixed] slow work finished
// [fixed] next handler received: slow result

// ---- ANSWER ----
// Without the return the chain never waits: the next link runs immediately
// with undefined and the async work finishes after the chain has moved on.
