/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q19
   ============================================================= */

// ---- QUESTION ----
// Is try/catch slow enough to be worth avoiding in hot code?

// ---- EXPLANATION ----
// The old advice that try/catch blocks deoptimise a function came from
// engines that are more than a decade out of date.
// In modern V8 a try block that never throws costs essentially nothing;
// entering the block is free, and only the actual throw is expensive.
// So place try/catch where it makes the code clearest. The real cost to
// worry about is throwing errors in a loop as ordinary control flow.

// ---- CODE ----
function sumWithTryInsideLoop(limit) {
  let runningTotal = 0;
  for (let index = 1; index <= limit; index += 1) {
    try {
      runningTotal += index;
    } catch {
      runningTotal = -1;
    }
  }
  return runningTotal;
}

function sumWithTryAroundLoop(limit) {
  let runningTotal = 0;
  try {
    for (let index = 1; index <= limit; index += 1) {
      runningTotal += index;
    }
  } catch {
    runningTotal = -1;
  }
  return runningTotal;
}

const insideResult = sumWithTryInsideLoop(100000);
const aroundResult = sumWithTryAroundLoop(100000);

console.log("total with try inside the loop:", insideResult);
console.log("total with try around the loop:", aroundResult);
console.log("same answer either way?", insideResult === aroundResult);
console.log("choose the placement that reads best, not the one you think is faster");

// ---- OUTPUT ----
// total with try inside the loop: 5000050000
// total with try around the loop: 5000050000
// same answer either way? true
// choose the placement that reads best, not the one you think is faster

// ---- ANSWER ----
// try/catch on a path that does not throw is effectively free in modern
// engines; only throwing is costly, so optimise for readability.
