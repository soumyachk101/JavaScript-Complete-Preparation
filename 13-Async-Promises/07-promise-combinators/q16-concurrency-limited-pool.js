/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you run a list of tasks with at most N of them in flight at the same
// time, instead of all at once or strictly one by one?

// ---- EXPLANATION ----
// Promise.all starts everything immediately, which can overwhelm a real API
// with rate limits. A concurrency pool keeps a fixed number of "workers"
// pulling the next task off a shared queue, so only N tasks ever run at once.
// The trap is looping with `await` inside a `for` loop, which accidentally
// limits concurrency to 1 instead of N.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(valueToResolve), milliseconds);
  });
}

async function runWithConcurrencyLimit(taskLabels, limit, runTask) {
  const results = new Array(taskLabels.length);
  let nextIndex = 0;
  let peakConcurrent = 0;
  let currentConcurrent = 0;

  async function worker() {
    while (nextIndex < taskLabels.length) {
      const currentIndex = nextIndex;
      nextIndex += 1;

      currentConcurrent += 1;
      peakConcurrent = Math.max(peakConcurrent, currentConcurrent);
      console.log("start:", taskLabels[currentIndex], "| running now:", currentConcurrent);

      results[currentIndex] = await runTask(taskLabels[currentIndex]);
      currentConcurrent -= 1;
      console.log("done :", taskLabels[currentIndex]);
    }
  }

  const workerCount = Math.min(limit, taskLabels.length);
  const workers = [];
  for (let workerId = 0; workerId < workerCount; workerId += 1) {
    workers.push(worker());
  }
  await Promise.all(workers);

  return { results, peakConcurrent };
}

async function main() {
  const taskLabels = ["job-1", "job-2", "job-3", "job-4", "job-5"];
  const concurrencyLimit = 2;

  const { results, peakConcurrent } = await runWithConcurrencyLimit(taskLabels, concurrencyLimit, (label) =>
    delay(30, label + ":done")
  );

  console.log("all results:", results.join(", "));
  console.log("peak concurrent tasks:", peakConcurrent);
  console.log("limit respected:", peakConcurrent <= concurrencyLimit);
}

main();

// ---- OUTPUT ----
// start: job-1 | running now: 1
// start: job-2 | running now: 2
// done : job-1
// start: job-3 | running now: 2
// done : job-2
// start: job-4 | running now: 2
// done : job-3
// start: job-5 | running now: 2
// done : job-4
// done : job-5
// all results: job-1:done, job-2:done, job-3:done, job-4:done, job-5:done
// peak concurrent tasks: 2
// limit respected: true

// ---- ANSWER ----
// A small pool of workers pulls from a shared queue and awaits one task each,
// which caps how many promises are ever in flight at once.
