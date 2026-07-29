/* =============================================================
   05-Loops / 02-while-loop / Q02
   ============================================================= */

// ---- QUESTION ----
// When should you choose `while` over `for`?

// ---- EXPLANATION ----
// The simple rule:
//   number of iterations is KNOWN     -> for   (looping an array, 1 to 10)
//   don't know when it will stop      -> while (user input, until a queue is empty)
// Below, a queue is processed — we don't know in advance how many items there are.

// ---- CODE ----
const taskQueue = ["send email", "generate report", "take backup"];

while (taskQueue.length > 0) {
  const currentTask = taskQueue.shift();   // takes out the first item
  console.log("working on:", currentTask, "| remaining:", taskQueue.length);
}

console.log("all tasks done");

// ---- OUTPUT ----
// working on: send email | remaining: 2
// working on: generate report | remaining: 1
// working on: take backup | remaining: 0
// all tasks done

// ---- ANSWER ----
// Use for when the count is known, while when you don't know when it will end.
