/* =============================================================
   14-Error-Handling / 06-async-errors / Q05
   ============================================================= */

// ---- QUESTION ----
// Which parts of a promise chain does a .catch actually cover?

// ---- EXPLANATION ----
// A .catch only covers the steps written above it. Anything added after it is
// outside its reach and needs its own handler.
// A .catch that runs and returns a value also repairs the chain: the promise it
// produces is fulfilled with that value, so the next .then receives it.
// The trap is putting the .catch too early, which leaves the later steps naked.

// ---- CODE ----
function failingStep() {
  return Promise.reject(new Error("step two failed"));
}

async function main() {
  await Promise.resolve("start")
    .then(() => console.log("step one succeeded"))
    .catch(() => console.log("early catch is above the failure, so it never runs"))
    .then(failingStep)
    .then(() => console.log("step three is skipped"))
    .catch((error) => console.log("late catch handled:", error.message));

  console.log("---");

  await Promise.reject(new Error("first failure"))
    .catch((error) => {
      console.log("middle catch handled:", error.message);
      return "recovered value";
    })
    .then((value) => {
      console.log("chain resumed with:", value);
      throw new Error("second failure");
    })
    .catch((error) => console.log("final catch handled:", error.message));
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// A .catch covers only the steps above it and repairs the chain when it returns,
// so put it at the end unless you deliberately want to recover mid-chain.
