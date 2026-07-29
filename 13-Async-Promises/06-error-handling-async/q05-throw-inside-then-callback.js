/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q05
   ============================================================= */

// ---- QUESTION ----
// What happens when you throw an error inside a .then() callback?

// ---- EXPLANATION ----
// A throw inside a .then() callback rejects the promise that .then() returned,
// so the error travels down the chain to the next .catch().
// This means a bug in a formatting step is reported exactly like a failure of
// the original async work - both arrive at the same handler.
// The trap is expecting a surrounding try/catch to see it: the callback runs
// later, long after the synchronous code around the chain has finished.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function fetchOrder() {
  return delay(10).then(() => ({ orderId: 7, itemNames: null }));
}

try {
  fetchOrder()
    .then((order) => {
      console.log("order arrived with id:", order.orderId);
      return order.itemNames.join(", ");
    })
    .then((joinedNames) => console.log("this step is skipped:", joinedNames))
    .catch((error) => console.log("catch received a TypeError:", error instanceof TypeError))
    .then(() => console.log("chain recovered and finished:", true));
} catch (error) {
  console.log("the outer try/catch never runs:", error.message);
}

console.log("synchronous code finished first:", true);

// ---- OUTPUT ----

// ---- ANSWER ----
// Throwing inside .then() rejects that step's promise, so the error is
// delivered to the next .catch() and not to any surrounding try/catch.
