/* =============================================================
   13-Async-Promises / 02-callbacks / Q06
   ============================================================= */

// ---- QUESTION ----
// In what order do synchronous code and several asynchronous callbacks run?

// ---- EXPLANATION ----
// All synchronous code runs first, to completion. Only then does the event
// loop pick up finished timer callbacks, in order of their due time.
// A `delay(ms)` helper built on setTimeout makes this easy to observe.
// The trap: reading the source top to bottom and expecting that order - the
// registration order of a timer says nothing about when it fires.

// ---- CODE ----
function delay(milliseconds, delayCallback) {
  setTimeout(delayCallback, milliseconds);
}

const executionLog = [];

function record(stepLabel) {
  executionLog.push(stepLabel);
  console.log("ran ->", stepLabel);
}

record("sync-1");

delay(60, function slowestCallback() {
  record("timer-60ms");
  console.log("final order ->", executionLog.join(" | "));
});

delay(20, function middleCallback() {
  record("timer-20ms");
});

delay(0, function fastestCallback() {
  record("timer-0ms");
});

record("sync-2");
console.log("log right after sync code ->", executionLog.join(" | "));

// ---- OUTPUT ----
// ran -> sync-1
// ran -> sync-2
// log right after sync code -> sync-1 | sync-2
// ran -> timer-0ms
// ran -> timer-20ms
// ran -> timer-60ms
// final order -> sync-1 | sync-2 | timer-0ms | timer-20ms | timer-60ms

// ---- ANSWER ----
// Synchronous lines finish first, then timer callbacks fire ordered by their
// delay, not by the order they appear in the file.
