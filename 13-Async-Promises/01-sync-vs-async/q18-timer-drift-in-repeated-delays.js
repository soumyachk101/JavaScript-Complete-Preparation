/* =============================================================
   13-Async-Promises / 01-sync-vs-async / Q18
   ============================================================= */

// ---- QUESTION ----
// Can you count repeated timers to measure time accurately?

// ---- EXPLANATION ----
// No. Each timer takes at least its delay and usually a little more, and the
// small extras add up - this is called drift. After several rounds the total
// elapsed time is always greater than delay multiplied by the number of rounds,
// never less. For real timing, read the clock with Date.now() instead of
// trusting tick counts. The trap is using an interval as a stopwatch.

// ---- CODE ----
const stepDelay = 20;
const totalSteps = 3;
const startTimestamp = Date.now();
let completedSteps = 0;

function delay(milliseconds) {
  return new Promise(function scheduleResolve(resolve) {
    setTimeout(resolve, milliseconds);
  });
}

function runNextStep() {
  return delay(stepDelay).then(function afterStep() {
    completedSteps += 1;
    console.log("step " + completedSteps + " of " + totalSteps + " finished");
    if (completedSteps < totalSteps) {
      return runNextStep();
    }
    const elapsedMilliseconds = Date.now() - startTimestamp;
    const idealMilliseconds = stepDelay * totalSteps;
    console.log("steps completed:", completedSteps);
    console.log("elapsed time is at least the ideal total:", elapsedMilliseconds >= idealMilliseconds);
    console.log("tick count is a reliable clock:", false);
    return "finished";
  });
}

runNextStep().catch(function handleFailure(stepError) {
  console.log("step chain failed:", stepError.message);
});

console.log("chained timer steps started");

// ---- OUTPUT ----
// chained timer steps started
// step 1 of 3 finished
// step 2 of 3 finished
// step 3 of 3 finished
// steps completed: 3
// elapsed time is at least the ideal total: true
// tick count is a reliable clock: false

// ---- ANSWER ----
// Repeated timers drift because every round waits a bit longer than requested,
// so measure elapsed time with the clock instead of counting ticks.
