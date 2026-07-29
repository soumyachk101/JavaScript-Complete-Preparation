/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q10
   ============================================================= */

// ---- QUESTION ----
// What happens to the rest of a chain when one .then callback throws?

// ---- EXPLANATION ----
// A throw inside a handler rejects the promise that handler returned, so the
// chain switches to the error track from that point on.
// Every following .then is skipped without running, and the rejection keeps
// travelling down until a .catch handles it.
// The trap is expecting later steps to "still do their bit" - once the chain
// is rejected, only rejection handlers are considered.

// ---- CODE ----
Promise.resolve("user record")
  .then((receivedValue) => {
    console.log("step 1 ok with:", receivedValue);
    return receivedValue;
  })
  .then(() => {
    console.log("step 2 is about to throw");
    throw new Error("step 2 could not parse the record");
  })
  .then(() => {
    console.log("step 3 never runs");
    return "unused";
  })
  .then(() => {
    console.log("step 4 never runs");
  })
  .catch((caughtError) => {
    console.log("catch received:", caughtError.message);
    return "replacement value";
  })
  .then((receivedValue) => {
    console.log("chain continues after the catch with:", receivedValue);
  });

// ---- OUTPUT ----
// step 1 ok with: user record
// step 2 is about to throw
// catch received: step 2 could not parse the record
// chain continues after the catch with: replacement value

// ---- ANSWER ----
// A throw rejects the chain, all following .then handlers are skipped, and
// the error travels down until a .catch picks it up.
