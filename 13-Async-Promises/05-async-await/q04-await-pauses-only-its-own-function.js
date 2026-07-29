/* =============================================================
   13-Async-Promises / 05-async-await / Q04
   ============================================================= */

// ---- QUESTION ----
// Does `await` pause the whole program, or only the async function it is in?

// ---- EXPLANATION ----
// `await` only suspends the async function that contains it. The rest of the
// program keeps running: the caller receives a pending promise immediately and
// continues to the next statement. Beginners read `await` as "stop everything
// here", but JavaScript is still single threaded and simply goes back to the
// remaining work while the awaited promise is pending.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, milliseconds);
  });
}

async function slowTask() {
  console.log("2. slowTask started");
  await delay(30);
  console.log("4. slowTask resumed after await");
}

console.log("1. before calling slowTask");
slowTask();
console.log("3. after calling slowTask - the caller was never blocked");

// ---- OUTPUT ----
// 1. before calling slowTask
// 2. slowTask started
// 3. after calling slowTask - the caller was never blocked
// 4. slowTask resumed after await

// ---- ANSWER ----
// `await` suspends only its own async function; the caller keeps running with a
// pending promise in hand.
