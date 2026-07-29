/* =============================================================
   05-Loops / 01-for-loop / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a loop, and why do we need one instead of repeating code?

// ---- EXPLANATION ----
// A loop means repeating the same task over and over. Copy-pasting the same
// console.log 5 times makes the code long, and doing it 500 times would be
// impossible. A loop keeps a counter variable, updates it each time, and
// keeps running the code as long as the condition stays true.

// ---- CODE ----
// Without a loop (the bad way):
console.log("Without a loop: line 1");
console.log("Without a loop: line 2");
console.log("Without a loop: line 3");

// With a loop (the good way):
for (let lineNumber = 1; lineNumber <= 3; lineNumber++) {
  console.log("With a loop: line", lineNumber);
}

// ---- OUTPUT ----
// Without a loop: line 1
// Without a loop: line 2
// Without a loop: line 3
// With a loop: line 1
// With a loop: line 2
// With a loop: line 3

// ---- ANSWER ----
// A loop is a tool for repetition. It means less code, fewer mistakes, and
// makes it easy to change how many times something runs.
