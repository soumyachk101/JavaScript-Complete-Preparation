/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you run a list of simulated requests one after another when the list
// length is not known in advance?

// ---- EXPLANATION ----
// You build the chain dynamically: start from Promise.resolve() and use
// reduce to append one .then per item in the list.
// Each appended link returns the promise for its own request, so the next
// item only starts once the previous one has settled.
// The trap is using map instead of reduce - map fires every request at once,
// which is parallel execution and not the sequence you asked for.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function fetchResource(resourceName) {
  console.log("fetching :", resourceName);
  return delay(10).then(() => resourceName + "-payload");
}

const resourceNames = ["users", "orders", "invoices"];
const collectedPayloads = [];

resourceNames
  .reduce((chainSoFar, resourceName) => {
    return chainSoFar
      .then(() => fetchResource(resourceName))
      .then((receivedPayload) => {
        console.log("collected:", receivedPayload);
        collectedPayloads.push(receivedPayload);
      });
  }, Promise.resolve())
  .then(() => {
    console.log("number of payloads:", collectedPayloads.length);
    console.log("final collection:", collectedPayloads.join(", "));
  })
  .catch((caughtError) => {
    console.log("sequence failed:", caughtError.message);
  });

// ---- OUTPUT ----
// fetching : users
// collected: users-payload
// fetching : orders
// collected: orders-payload
// fetching : invoices
// collected: invoices-payload
// number of payloads: 3
// final collection: users-payload, orders-payload, invoices-payload

// ---- ANSWER ----
// reduce over the list starting from Promise.resolve(), returning each
// request's promise, which chains the requests strictly one after another.
