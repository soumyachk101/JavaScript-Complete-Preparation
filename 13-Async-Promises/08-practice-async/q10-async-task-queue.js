/* =============================================================
   13-Async-Promises / 08-practice-async / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you build a queue where enqueued async tasks always run one at a
// time, in the order they were added, even if they are all enqueued at once?

// ---- EXPLANATION ----
// Every enqueued task is stored with its own resolve/reject pair, and a single
// internal loop drains the list, awaiting one task before starting the next.
// A guard flag stops more than one drain loop from running at the same time,
// so tasks enqueued in a burst still process strictly in order, never
// overlapping.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => setTimeout(() => resolve(valueToResolve), milliseconds));
}

function createTaskQueue() {
  const pendingItems = [];
  let isDraining = false;

  async function drain() {
    if (isDraining) return;
    isDraining = true;
    while (pendingItems.length > 0) {
      const { task, resolve, reject } = pendingItems.shift();
      try {
        resolve(await task());
      } catch (caughtError) {
        reject(caughtError);
      }
    }
    isDraining = false;
  }

  function enqueue(task) {
    return new Promise((resolve, reject) => {
      pendingItems.push({ task, resolve, reject });
      drain();
    });
  }

  return { enqueue };
}

async function main() {
  const taskQueue = createTaskQueue();
  const labels = ["task-1", "task-2", "task-3"];

  const resultsPromise = Promise.all(
    labels.map((label) =>
      taskQueue.enqueue(() => {
        console.log("processing", label);
        return delay(20, label + ":done");
      })
    )
  );

  const results = await resultsPromise;
  console.log("results in enqueue order:", results.join(", "));
}

main();

// ---- OUTPUT ----
// processing task-1
// processing task-2
// processing task-3
// results in enqueue order: task-1:done, task-2:done, task-3:done

// ---- ANSWER ----
// A drain loop guarded by a boolean flag processes one queued task at a time,
// so bursts of enqueue calls still run strictly in order.
