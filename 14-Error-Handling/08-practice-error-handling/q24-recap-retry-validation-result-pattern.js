/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q24
   ============================================================= */

// ---- QUESTION ----
// Putting it all together: what does one small program look like that
// validates its input, retries a flaky operation, and reports everything
// through a Result instead of throwing at the call site?

// ---- EXPLANATION ----
// This recap combines three ideas from this folder: a validator that collects
// every problem with the input, a retry loop for an operation that fails
// sometimes but often succeeds soon after, and a Result object so the very
// top-level caller never needs a try/catch at all.
// The pieces stay small and separate - validate, then retry, then wrap - and
// each one only does its own job, which is what makes them easy to combine
// instead of tangled together in one function.
// The trap: validation errors and transient failures are different things -
// validation should never be retried (bad input stays bad input), only the
// operation that might succeed on a second attempt should be.

// ---- CODE ----
function validateOrderRequest(request) {
  const problems = [];
  if (!request.sku || typeof request.sku !== "string") {
    problems.push("sku must be a non-empty string");
  }
  if (!Number.isInteger(request.quantity) || request.quantity <= 0) {
    problems.push("quantity must be a positive whole number");
  }
  return problems;
}

function retry(fn, maxAttempts) {
  let lastError;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return fn();
    } catch (error) {
      lastError = error;
      console.log(`  retry: attempt ${attempt} failed (${error.message})`);
    }
  }
  throw lastError;
}

function makeFlakySubmit(failuresBeforeSuccess) {
  let callCount = 0;
  return function submitOrder() {
    callCount += 1;
    if (callCount <= failuresBeforeSuccess) {
      throw new Error("warehouse service busy");
    }
    return `order confirmed on attempt ${callCount}`;
  };
}

function placeOrder(request, submitFn) {
  const problems = validateOrderRequest(request);
  if (problems.length > 0) {
    return { ok: false, stage: "validation", value: null, problems };
  }

  try {
    const confirmation = retry(submitFn, 3);
    return { ok: true, stage: "submitted", value: confirmation, problems: [] };
  } catch (error) {
    return { ok: false, stage: "submission", value: null, problems: [error.message] };
  }
}

console.log("--- valid request, flaky service recovers ---");
console.log(placeOrder({ sku: "sku-1", quantity: 2 }, makeFlakySubmit(2)));

console.log("--- invalid request, never even attempts submission ---");
console.log(placeOrder({ sku: "", quantity: -1 }, makeFlakySubmit(0)));

console.log("--- valid request, service never recovers ---");
console.log(placeOrder({ sku: "sku-1", quantity: 2 }, makeFlakySubmit(10)));

// ---- OUTPUT ----
// --- valid request, flaky service recovers ---
//   retry: attempt 1 failed (warehouse service busy)
//   retry: attempt 2 failed (warehouse service busy)
// {
//   ok: true,
//   stage: 'submitted',
//   value: 'order confirmed on attempt 3',
//   problems: []
// }
// --- invalid request, never even attempts submission ---
// {
//   ok: false,
//   stage: 'validation',
//   value: null,
//   problems: [
//     'sku must be a non-empty string',
//     'quantity must be a positive whole number'
//   ]
// }
// --- valid request, service never recovers ---
//   retry: attempt 1 failed (warehouse service busy)
//   retry: attempt 2 failed (warehouse service busy)
//   retry: attempt 3 failed (warehouse service busy)
// {
//   ok: false,
//   stage: 'submission',
//   value: null,
//   problems: [ 'warehouse service busy' ]
// }

// ---- ANSWER ----
// Validate first and fail fast without retrying bad input, retry only the
// operation that can genuinely recover, and report the whole outcome through one Result object.
