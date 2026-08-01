/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q18
   ============================================================= */

// ---- QUESTION ----
// Inside a for loop, does it matter whether `await` is used on every iteration
// or only once after the loop, when the iterations do not depend on each other?

// ---- EXPLANATION ----
// `await` inside the loop body pauses that iteration of the loop before moving
// to the next one, so each task only starts once the previous one has fully
// finished - this serialises independent work by accident. Collecting the
// promises inside the loop without awaiting them, then awaiting Promise.all
// once after the loop, lets every task start together. The trap is that both
// versions look almost identical and both "work", but one is much slower.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(valueToResolve), milliseconds);
  });
}

function fetchNotification(id) {
  return delay(25, "notification-" + id);
}

async function withAwaitInsideLoop(ids) {
  const results = [];
  for (const id of ids) {
    results.push(await fetchNotification(id));
  }
  return results;
}

async function withAwaitOutsideLoop(ids) {
  const pendingCalls = [];
  for (const id of ids) {
    pendingCalls.push(fetchNotification(id));
  }
  return Promise.all(pendingCalls);
}

async function main() {
  const ids = [1, 2, 3];

  const insideStart = Date.now();
  const insideResults = await withAwaitInsideLoop(ids);
  const insideDuration = Date.now() - insideStart;
  console.log("await inside loop  :", insideResults.join(", "));

  const outsideStart = Date.now();
  const outsideResults = await withAwaitOutsideLoop(ids);
  const outsideDuration = Date.now() - outsideStart;
  console.log("await outside loop :", outsideResults.join(", "));

  console.log("same results:", insideResults.join() === outsideResults.join());
  console.log("outside-loop version finished faster:", outsideDuration < insideDuration);
}

main();

// ---- OUTPUT ----
// await inside loop  : notification-1, notification-2, notification-3
// await outside loop : notification-1, notification-2, notification-3
// same results: true
// outside-loop version finished faster: true

// ---- ANSWER ----
// Awaiting inside the loop body serialises independent tasks by accident;
// collecting promises first and awaiting Promise.all once runs them together.
