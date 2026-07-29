/* =============================================================
   05-Loops / 02-while-loop / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you process a queue with shift() in a while loop, and why is shift()
// slower than moving an index pointer?

// ---- EXPLANATION ----
// shift() removes the first element, so every remaining element has to slide
// down one slot. That makes a single shift() cost O(n), and draining a whole
// queue this way costs about O(n squared) moves.
// An index pointer leaves the array untouched and simply remembers how far it
// has read, so each step is O(1) and the whole drain is O(n).
// For a handful of items the difference does not matter; for large queues the
// pointer version is the one that scales.

// ---- CODE ----
const shiftQueue = ["task-a", "task-b", "task-c"];
console.log("draining with shift():");
while (shiftQueue.length > 0) {
  const currentTask = shiftQueue.shift();
  console.log("  handling", currentTask, "| left in array:", shiftQueue.length);
}

const pointerQueue = ["task-a", "task-b", "task-c"];
let readIndex = 0;
console.log("draining with an index pointer:");
while (readIndex < pointerQueue.length) {
  const currentTask = pointerQueue[readIndex];
  console.log("  handling", currentTask, "| readIndex now:", readIndex);
  readIndex++;
}
console.log("array untouched by the pointer version:", pointerQueue.length, "items");

// Rough cost comparison on a bigger queue.
const queueSize = 20000;
const bigShiftQueue = [];
let fillIndex = 0;
while (fillIndex < queueSize) {
  bigShiftQueue.push(fillIndex);
  fillIndex++;
}
const bigPointerQueue = bigShiftQueue.slice();

let shiftedCount = 0;
while (bigShiftQueue.length > 0) {
  bigShiftQueue.shift();
  shiftedCount++;
}

let pointerCount = 0;
while (pointerCount < bigPointerQueue.length) {
  pointerCount++;
}

console.log("both drained", shiftedCount, "and", pointerCount, "items");
console.log("shift() re-indexes the array on every call, the pointer does not");

// ---- OUTPUT ----
// draining with shift():
//   handling task-a | left in array: 2
//   handling task-b | left in array: 1
//   handling task-c | left in array: 0
// draining with an index pointer:
//   handling task-a | readIndex now: 0
//   handling task-b | readIndex now: 1
//   handling task-c | readIndex now: 2
// array untouched by the pointer version: 3 items
// both drained 20000 and 20000 items
// shift() re-indexes the array on every call, the pointer does not

// ---- ANSWER ----
// while (queue.length > 0) { queue.shift(); } works but costs O(n) per removal
// because elements shift down; an index pointer reads in O(1) per step.
