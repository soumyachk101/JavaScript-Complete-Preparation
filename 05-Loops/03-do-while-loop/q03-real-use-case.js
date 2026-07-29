/* =============================================================
   05-Loops / 03-do-while-loop / Q03
   ============================================================= */

// ---- QUESTION ----
// Give a realistic use case where do-while is the right choice.

// ---- EXPLANATION ----
// Cases where the action must happen at least once before you can decide if
// it needs to happen again:
//   - showing a menu (it must be shown first, then the user chooses)
//   - asking for input (you must ask first)
//   - retry logic (you must try at least once first)
// Below is a simulation of retry logic.

// ---- CODE ----
const serverResponses = ["error", "error", "success"];
let responseIndex = 0;
let currentResponse;
let tryCount = 0;

do {
  currentResponse = serverResponses[responseIndex];
  tryCount++;
  console.log("try", tryCount, "-> server said:", currentResponse);
  responseIndex++;
} while (currentResponse !== "success" && responseIndex < serverResponses.length);

console.log("total tries:", tryCount);

// ---- OUTPUT ----
// try 1 -> server said: error
// try 2 -> server said: error
// try 3 -> server said: success
// total tries: 3

// ---- ANSWER ----
// For tasks that must run at least once (menu, input, retry), do-while fits well.
