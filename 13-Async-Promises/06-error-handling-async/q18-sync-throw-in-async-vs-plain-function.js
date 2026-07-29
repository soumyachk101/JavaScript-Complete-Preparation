/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q18
   ============================================================= */

// ---- QUESTION ----
// If a validation guard throws before any await, does the caller catch it
// synchronously or as a rejection?

// ---- EXPLANATION ----
// In an async function every throw becomes a rejection of the returned
// promise, even one that happens before the first await.
// A plain function that returns a promise is different: a throw before the
// promise is created explodes synchronously at the call site.
// The trap is the plain-function version - a caller that only wrote .catch()
// gets a synchronous crash instead, so make such helpers async.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function asyncValidator(pageSize) {
  if (pageSize > 100) {
    throw new Error("pageSize " + pageSize + " is too large");
  }
  await delay(10);
  return "loaded " + pageSize + " rows";
}

function plainValidator(pageSize) {
  if (pageSize > 100) {
    throw new Error("pageSize " + pageSize + " is too large");
  }
  return delay(10).then(() => "loaded " + pageSize + " rows");
}

(async function main() {
  const asyncCallResult = asyncValidator(500);
  console.log("async version returned a promise:", asyncCallResult instanceof Promise);
  await asyncCallResult.catch((error) => console.log("async version rejected:", error.message));

  try {
    plainValidator(500);
  } catch (error) {
    console.log("plain version threw synchronously:", error.message);
  }

  console.log("mark validating helpers async to keep failures uniform:", true);
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// An async function converts every throw into a rejection, while a plain
// promise-returning function can still throw synchronously at the call site.
