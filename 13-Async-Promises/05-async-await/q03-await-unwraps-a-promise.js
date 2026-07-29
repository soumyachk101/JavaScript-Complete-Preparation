/* =============================================================
   13-Async-Promises / 05-async-await / Q03
   ============================================================= */

// ---- QUESTION ----
// What does `await` give you when applied to a promise?

// ---- EXPLANATION ----
// `await somePromise` suspends the async function until that promise settles and
// then evaluates to its fulfilled value, so you read the result as an ordinary
// variable instead of inside a .then callback. Without `await` you hold the
// promise object itself. The trap is forgetting the keyword and later wondering
// why your variable prints as "[object Promise]".

// ---- CODE ----
function delay(milliseconds, value) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(value);
    }, milliseconds);
  });
}

async function compareAwaitedAndRaw() {
  const rawPromise = delay(20, "temperature: 21C");
  console.log("without await:", String(rawPromise));

  const awaitedValue = await rawPromise;
  console.log("with await   :", awaitedValue);
}

compareAwaitedAndRaw();

// ---- OUTPUT ----
// without await: [object Promise]
// with await   : temperature: 21C

// ---- ANSWER ----
// `await` unwraps a promise into its fulfilled value; without it you are holding
// the promise object itself.
