/* =============================================================
   05-Loops / 02-while-loop / Q04
   ============================================================= */

// ---- QUESTION ----
// If the while condition is false at the start, how many times does the body run?

// ---- EXPLANATION ----
// Not even once. while checks first, then runs the body (pre-test loop).
// This is the main difference from do-while — do-while always runs at least once.

// ---- CODE ----
let itemCount = 0;
let processedCount = 0;

while (itemCount > 0) {
  processedCount++;
  itemCount--;
}

console.log("body ran:", processedCount, "times");

// ---- OUTPUT ----
// body ran: 0 times

// ---- ANSWER ----
// It never runs — while checks the condition first.
