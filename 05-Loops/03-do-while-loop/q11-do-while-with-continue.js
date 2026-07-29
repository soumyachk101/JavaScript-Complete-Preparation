/* =============================================================
   05-Loops / 03-do-while-loop / Q11
   ============================================================= */

// ---- QUESTION ----
// What does continue do inside a do-while loop, and where does it jump to?

// ---- EXPLANATION ----
// continue skips the rest of the loop body and jumps straight to the condition
// test at the bottom of the do-while.
// This is a common source of infinite loops: if the counter is only increased
// at the end of the body, continue skips that increase and the condition never
// changes.
// The safe habit is to advance the counter BEFORE any continue, so every path
// through the body still makes progress.

// ---- CODE ----
const temperatureList = [21, -1, 25, -3, 30];
let readingIndex = 0;
let validReadingCount = 0;

do {
  const currentTemperature = temperatureList[readingIndex];
  readingIndex++; // advanced before continue, so progress always happens

  if (currentTemperature < 0) {
    console.log("skipping bad reading:", currentTemperature);
    continue; // jumps directly to the while(...) test below
  }

  validReadingCount++;
  console.log("kept reading:", currentTemperature);
} while (readingIndex < temperatureList.length);

console.log("valid readings kept:", validReadingCount);

// ---- OUTPUT ----
// kept reading: 21
// skipping bad reading: -1
// kept reading: 25
// skipping bad reading: -3
// kept reading: 30
// valid readings kept: 3

// ---- ANSWER ----
// continue skips the remaining body and jumps to the while(...) condition test,
// so any counter update must happen before the continue.
