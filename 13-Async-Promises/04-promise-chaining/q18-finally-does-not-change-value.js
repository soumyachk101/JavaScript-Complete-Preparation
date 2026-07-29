/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q18
   ============================================================= */

// ---- QUESTION ----
// Does .finally change the value that travels down the chain?

// ---- EXPLANATION ----
// No. .finally is for cleanup: it runs on both tracks, receives no arguments
// and its return value is thrown away.
// The original fulfilment value passes straight through to the next .then, so
// .finally is transparent by design.
// The trap is trying to transform data inside .finally - the returned value is
// ignored and the next handler still sees the old one.

// ---- CODE ----
function runValuePassThrough() {
  return Promise.resolve("original value")
    .finally(() => {
      console.log("finally ran during the successful chain");
      return "value produced inside finally";
    })
    .then((receivedValue) => {
      console.log("value after finally:", receivedValue);
      console.log("value was replaced:", receivedValue !== "original value");
    });
}

function runArgumentCheck() {
  return Promise.resolve("another value")
    .finally((...receivedArguments) => {
      console.log("finally argument count:", receivedArguments.length);
    })
    .then((receivedValue) => {
      console.log("still carrying:", receivedValue);
    });
}

(async function main() {
  await runValuePassThrough();
  console.log("----");
  await runArgumentCheck();
})().catch((caughtError) => console.log("unexpected error:", caughtError.message));

// ---- OUTPUT ----
// finally ran during the successful chain
// value after finally: original value
// value was replaced: false
// ----
// finally argument count: 0
// still carrying: another value

// ---- ANSWER ----
// .finally receives no arguments and its return value is discarded, so the
// original resolved value continues down the chain unchanged.
