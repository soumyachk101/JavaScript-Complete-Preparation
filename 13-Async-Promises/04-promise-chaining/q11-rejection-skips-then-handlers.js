/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q11
   ============================================================= */

// ---- QUESTION ----
// If the very first promise in a chain is already rejected, do the .then
// fulfilment handlers still run?

// ---- EXPLANATION ----
// No. A rejected promise has no fulfilment value, so every .then that only
// supplies a success callback is skipped completely.
// The rejection is handed straight to the first handler that can deal with
// errors, which is normally the .catch at the end of the chain.
// The trap is putting cleanup or logging in a plain .then and assuming it
// runs "in any case" - it does not run on the error track.

// ---- CODE ----
let fulfilmentHandlersThatRan = 0;

Promise.reject(new Error("database is offline"))
  .then(() => {
    fulfilmentHandlersThatRan += 1;
    console.log("handler A ran");
  })
  .then(() => {
    fulfilmentHandlersThatRan += 1;
    console.log("handler B ran");
  })
  .then(() => {
    fulfilmentHandlersThatRan += 1;
    console.log("handler C ran");
  })
  .catch((caughtError) => {
    console.log("catch received:", caughtError.message);
    console.log("fulfilment handlers that ran:", fulfilmentHandlersThatRan);
    return "connection retried later";
  })
  .then((receivedValue) => {
    console.log("after the catch the chain is healthy again:", receivedValue);
  });

// ---- OUTPUT ----
// catch received: database is offline
// fulfilment handlers that ran: 0
// after the catch the chain is healthy again: connection retried later

// ---- ANSWER ----
// A rejected promise skips every fulfilment-only .then and goes directly to
// the first error handler in the chain.
