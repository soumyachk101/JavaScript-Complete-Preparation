/* =============================================================
   06-Functions / 08-practice-problems / Q18
   ============================================================= */

// ---- QUESTION ----
// A factory returns three closures that all read and write the same variable.
// What does the sequence of calls print, and do two counters share state?

// ---- EXPLANATION ----
// Calling `createSharedCounter()` once creates a scope, and that scope's
// `sharedCount` is SHARED across the three functions -- increment, reset, read
// all see the same variable.
// But calling it twice creates TWO separate scopes, so firstCounter and secondCounter have no relation.
// Common bug: assuming increasing one counter increases the other, or keeping
// `sharedCount` outside the factory and mixing the state of all instances.

// ---- CODE ----
function createSharedCounter() {
  let sharedCount = 0;

  return {
    increment: function () {
      sharedCount = sharedCount + 1;
      return sharedCount;
    },
    reset: function () {
      sharedCount = 0;
      return sharedCount;
    },
    read: function () {
      return sharedCount;
    },
  };
}

const firstCounter = createSharedCounter();
const secondCounter = createSharedCounter();

console.log("first increment ->", firstCounter.increment());
console.log("first increment ->", firstCounter.increment());
console.log("second read ->", secondCounter.read());
console.log("first read ->", firstCounter.read());
console.log("first reset ->", firstCounter.reset());
console.log("first read after reset ->", firstCounter.read());

// ---- OUTPUT ----
// first increment -> 1
// first increment -> 2
// second read -> 0
// first read -> 2
// first reset -> 0
// first read after reset -> 0

// ---- ANSWER ----
// All closures from one factory call share the same variable.
// Separate calls = separate scopes = separate state, no mixing.
