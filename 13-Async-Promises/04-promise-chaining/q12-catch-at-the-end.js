/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q12
   ============================================================= */

// ---- QUESTION ----
// Why is a single .catch at the end of a chain usually enough for the whole
// chain?

// ---- EXPLANATION ----
// Errors travel downwards, so a .catch placed last sees a failure from any
// step above it, no matter which one broke.
// This keeps error handling in one place instead of repeating it after every
// asynchronous step.
// The trap is adding a .catch after every link "to be safe": the extra
// handlers swallow errors early and hide where the failure really came from.

// ---- CODE ----
function runChain(failingStepNumber) {
  return Promise.resolve()
    .then(() => {
      if (failingStepNumber === 1) throw new Error("step 1 failed");
      console.log("  step 1 ok");
      return "payload";
    })
    .then((receivedValue) => {
      if (failingStepNumber === 2) throw new Error("step 2 failed");
      console.log("  step 2 ok with:", receivedValue);
      return receivedValue;
    })
    .then((receivedValue) => {
      if (failingStepNumber === 3) throw new Error("step 3 failed");
      console.log("  step 3 ok with:", receivedValue);
      console.log("  chain completed without errors");
    })
    .catch((caughtError) => {
      console.log("  single catch at the end handled:", caughtError.message);
    });
}

(async function main() {
  for (const failingStepNumber of [1, 2, 3, 0]) {
    console.log("run where the failing step is:", failingStepNumber);
    await runChain(failingStepNumber);
  }
})().catch((caughtError) => console.log("unexpected error:", caughtError.message));

// ---- OUTPUT ----
// run where the failing step is: 1
//   single catch at the end handled: step 1 failed
// run where the failing step is: 2
//   step 1 ok
//   single catch at the end handled: step 2 failed
// run where the failing step is: 3
//   step 1 ok
//   step 2 ok with: payload
//   single catch at the end handled: step 3 failed
// run where the failing step is: 0
//   step 1 ok
//   step 2 ok with: payload
//   step 3 ok with: payload
//   chain completed without errors

// ---- ANSWER ----
// Because rejections propagate downwards, one .catch at the end covers every
// step above it and keeps error handling in a single place.
