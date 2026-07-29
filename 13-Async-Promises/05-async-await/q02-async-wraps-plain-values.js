/* =============================================================
   13-Async-Promises / 05-async-await / Q02
   ============================================================= */

// ---- QUESTION ----
// How does an async function treat a plain value, an existing promise and no
// return statement at all?

// ---- EXPLANATION ----
// A plain value is wrapped in a fulfilled promise. An existing promise is not
// wrapped twice - it is adopted, so you get one flat promise, never a promise of
// a promise. A function with no return statement still produces a promise, and
// that promise fulfils with undefined. This is why `await` works the same on all
// three shapes.

// ---- CODE ----
function delay(milliseconds, value) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(value);
    }, milliseconds);
  });
}

async function returnsPlainNumber() {
  return 42;
}

async function returnsAnotherPromise() {
  return delay(20, "from inner promise");
}

async function returnsNothing() {
  console.log("returnsNothing body ran");
}

returnsPlainNumber().then(function (result) {
  console.log("plain value result   :", result);
});

returnsAnotherPromise().then(function (result) {
  console.log("adopted promise result:", result, "| still one promise deep");
});

returnsNothing().then(function (result) {
  console.log("no return statement  :", result);
});

// ---- OUTPUT ----
// returnsNothing body ran
// plain value result   : 42
// no return statement  : undefined
// adopted promise result: from inner promise | still one promise deep

// ---- ANSWER ----
// Values are wrapped, promises are adopted (never nested), and a missing return
// produces a promise fulfilled with undefined.
