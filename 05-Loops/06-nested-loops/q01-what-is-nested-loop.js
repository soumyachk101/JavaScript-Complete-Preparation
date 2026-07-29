/* =============================================================
   05-Loops / 06-nested-loops / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a nested loop and how many times does the inner body run?

// ---- EXPLANATION ----
// A loop inside a loop. On EVERY round of the outer loop, the inner loop
// runs COMPLETELY.
// Total runs = outer count x inner count. 3 x 4 = 12 times.

// ---- CODE ----
let innerRunCount = 0;

for (let outerIndex = 1; outerIndex <= 3; outerIndex++) {
  for (let innerIndex = 1; innerIndex <= 4; innerIndex++) {
    innerRunCount++;
  }
}

console.log("outer ran: 3 times");
console.log("inner body ran:", innerRunCount, "times (3 x 4)");

// ---- OUTPUT ----
// outer ran: 3 times
// inner body ran: 12 times (3 x 4)

// ---- ANSWER ----
// The inner body runs outer x inner times — 12 times here.
