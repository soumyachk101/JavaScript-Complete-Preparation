/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you put everything together into a data pipeline that fetches,
// validates and transforms data with one place for errors and one for cleanup?

// ---- EXPLANATION ----
// Each stage is a small function that takes the previous result and returns a
// value or a promise, and the chain wires the stages together in order.
// One .catch at the end handles a failure from any stage, and one .finally
// runs the cleanup on both the success and the failure path.
// The trap is mixing the stages into one giant handler: keeping them separate
// is what makes the chain readable and the error handling single-placed.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function fetchRawOrders(shouldReturnBadData) {
  return delay(10).then(() => {
    console.log("stage 1: raw orders fetched");
    if (shouldReturnBadData) {
      return [{ orderId: 1, amount: 100 }, { orderId: 2, amount: -5 }];
    }
    return [{ orderId: 1, amount: 100 }, { orderId: 2, amount: 250 }];
  });
}

function validateOrders(rawOrders) {
  console.log("stage 2: validating", rawOrders.length, "orders");
  const invalidOrder = rawOrders.find((order) => order.amount <= 0);
  if (invalidOrder) {
    throw new Error("order " + invalidOrder.orderId + " has a non-positive amount");
  }
  return rawOrders;
}

function transformOrders(validOrders) {
  return delay(10).then(() => {
    console.log("stage 3: transforming orders");
    return validOrders.map((order) => ({
      orderId: order.orderId,
      amountWithTax: Math.round(order.amount * 1.1 * 100) / 100,
    }));
  });
}

function runPipeline(shouldReturnBadData) {
  return fetchRawOrders(shouldReturnBadData)
    .then(validateOrders)
    .then(transformOrders)
    .then((transformedOrders) => {
      console.log("stage 4: pipeline result:", JSON.stringify(transformedOrders));
    })
    .catch((caughtError) => {
      console.log("pipeline failed:", caughtError.message);
    })
    .finally(() => {
      console.log("cleanup ran for this pipeline run");
    });
}

(async function main() {
  console.log("== run with good data ==");
  await runPipeline(false);
  console.log("== run with bad data ==");
  await runPipeline(true);
})().catch((caughtError) => console.log("unexpected error:", caughtError.message));

// ---- OUTPUT ----
// == run with good data ==
// stage 1: raw orders fetched
// stage 2: validating 2 orders
// stage 3: transforming orders
// stage 4: pipeline result: [{"orderId":1,"amountWithTax":110},{"orderId":2,"amountWithTax":275}]
// cleanup ran for this pipeline run
// == run with bad data ==
// stage 1: raw orders fetched
// stage 2: validating 2 orders
// pipeline failed: order 2 has a non-positive amount
// cleanup ran for this pipeline run

// ---- ANSWER ----
// Each pipeline stage is a function returning a value or a promise, chained
// with .then, closed by one .catch for errors and one .finally for cleanup.
