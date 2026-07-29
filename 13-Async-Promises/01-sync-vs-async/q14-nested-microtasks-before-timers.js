/* =============================================================
   13-Async-Promises / 01-sync-vs-async / Q14
   ============================================================= */

// ---- QUESTION ----
// If a microtask schedules another microtask, does the timer get a turn in
// between?

// ---- EXPLANATION ----
// No. The event loop keeps draining the microtask queue until it is truly
// empty, including microtasks added while draining. A chain of promise
// callbacks therefore finishes end to end before any timer runs. Taken to an
// extreme this starves timers and rendering. The trap is assuming a newly
// added microtask has to wait for the next loop turn.

// ---- CODE ----
setTimeout(function timerCallback() {
  console.log("timer finally runs, after the whole microtask chain");
}, 0);

Promise.resolve()
  .then(function chainStepOne() {
    console.log("microtask chain step 1");
    return "step 1 value";
  })
  .then(function chainStepTwo(previousValue) {
    console.log("microtask chain step 2, received:", previousValue);
    queueMicrotask(function extraMicrotask() {
      console.log("microtask added while draining still beats the timer");
    });
  })
  .then(function chainStepThree() {
    console.log("microtask chain step 3");
  })
  .catch(function handleFailure(chainError) {
    console.log("chain failed:", chainError.message);
  });

console.log("synchronous script done");

// ---- OUTPUT ----
// synchronous script done
// microtask chain step 1
// microtask chain step 2, received: step 1 value
// microtask added while draining still beats the timer
// microtask chain step 3
// timer finally runs, after the whole microtask chain

// ---- ANSWER ----
// Microtasks added during draining are handled in the same pass, so the entire
// promise chain completes before the first timer callback.
