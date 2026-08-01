/* =============================================================
   13-Async-Promises / 08-practice-async / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you await a specific target being reached by a counter that gets
// incremented by events over time, using Node's built-in EventEmitter?

// ---- EXPLANATION ----
// The counter itself just emits an "increment" event with its new value every
// time it changes. A helper wraps that in a Promise: it listens for the
// event, and once the value reaches the target it removes its own listener
// and resolves. This turns an ongoing stream of events into a single
// await-able moment, without polling the counter's value in a loop.

// ---- CODE ----
const { EventEmitter } = require("node:events");

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function waitForCount(emitter, targetCount) {
  return new Promise((resolve) => {
    function onIncrement(currentCount) {
      if (currentCount >= targetCount) {
        emitter.off("increment", onIncrement);
        resolve(currentCount);
      }
    }
    emitter.on("increment", onIncrement);
  });
}

async function driveCounter(emitter, steps) {
  let count = 0;
  for (let step = 0; step < steps; step += 1) {
    await delay(10);
    count += 1;
    console.log("incremented to", count);
    emitter.emit("increment", count);
  }
}

async function main() {
  const counterEvents = new EventEmitter();

  const targetReachedPromise = waitForCount(counterEvents, 3);
  driveCounter(counterEvents, 5);

  const reachedAt = await targetReachedPromise;
  console.log("target count reached at:", reachedAt);

  await delay(30);
}

main();

// ---- OUTPUT ----
// incremented to 1
// incremented to 2
// incremented to 3
// target count reached at: 3
// incremented to 4
// incremented to 5

// ---- ANSWER ----
// Listen for the event and resolve a Promise once the target is met, then
// remove the listener - that converts an event stream into one await point.
