/* =============================================================
   13-Async-Promises / 05-async-await / Q22
   ============================================================= */

// ---- QUESTION ----
// While an async function sits at an `await`, can other scheduled work still
// run?

// ---- EXPLANATION ----
// Yes. A suspended async function is not on the call stack, so the event loop is
// free and every timer or callback scheduled elsewhere fires on time. This is the
// key difference from a blocking loop, which really does freeze everything.
// The trap is confusing "this function is waiting" with "the program is waiting".

// ---- CODE ----
let tickCounter = 0;

// The interval stops itself after three ticks and resolves this promise.
const threeTicksDone = new Promise(function (resolve) {
  const tickTimer = setInterval(function () {
    tickCounter = tickCounter + 1;
    console.log("timer tick", tickCounter, "fired while the async function waits");
    if (tickCounter === 3) {
      clearInterval(tickTimer);
      resolve("timer finished");
    }
  }, 30);
});

async function longWaitingTask() {
  console.log("task: starting to wait");
  const timerMessage = await threeTicksDone;
  console.log("task: resumed after", timerMessage);
  console.log("ticks that happened during the await:", tickCounter);
}

longWaitingTask();

// ---- OUTPUT ----
// task: starting to wait
// timer tick 1 fired while the async function waits
// timer tick 2 fired while the async function waits
// timer tick 3 fired while the async function waits
// task: resumed after timer finished
// ticks that happened during the await: 3

// ---- ANSWER ----
// An awaiting async function leaves the event loop free, so timers and other
// callbacks keep firing normally.
