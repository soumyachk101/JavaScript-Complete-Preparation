/* =============================================================
   07-Arrays / 02-add-and-remove / Q06
   ============================================================= */

// ---- QUESTION ----
// Call pop() and shift() on an empty task list and show what they return.
// Then show why using that result directly can crash your program.

// ---- EXPLANATION ----
// Calling pop() or shift() on an empty array does not throw an error, it just returns undefined.
// The length is already 0, so it doesn't go negative - it stays 0.
// Trap: calling .toUpperCase() on undefined throws a TypeError, so you need to check first.
// The safe way is to check array.length beforehand, or guard the result with an if.
// If this check is missing while emptying a queue in a loop, the program will crash.

// ---- CODE ----
const taskQueue = [];
console.log("Start taskQueue ->", taskQueue, "length ->", taskQueue.length);

const poppedTask = taskQueue.pop();
const shiftedTask = taskQueue.shift();

console.log("pop() on empty returned ->", poppedTask);
console.log("shift() on empty returned ->", shiftedTask);
console.log("length is still ->", taskQueue.length);

try {
  console.log("Trying to use it ->", poppedTask.toUpperCase());
} catch (err) {
  console.log("Caught error ->", err.message);
}

const safeTask = taskQueue.length > 0 ? taskQueue.pop() : "no-task";
console.log("Safe fallback value ->", safeTask);

// ---- OUTPUT ----
// Start taskQueue -> [] length -> 0
// pop() on empty returned -> undefined
// shift() on empty returned -> undefined
// length is still -> 0
// Caught error -> Cannot read properties of undefined (reading 'toUpperCase')
// Safe fallback value -> no-task

// ---- ANSWER ----
// On an empty array, pop/shift return undefined, not an error, and the length stays 0.
// Check the length before using the result, otherwise you'll get a TypeError.
