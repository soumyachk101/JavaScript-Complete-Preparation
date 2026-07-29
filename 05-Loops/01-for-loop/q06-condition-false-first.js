/* =============================================================
   05-Loops / 01-for-loop / Q06
   ============================================================= */

// ---- QUESTION ----
// What happens if the loop condition is already false on the first check?

// ---- EXPLANATION ----
// The body never runs, not even once. A for loop is called a "pre-test loop"
// — it checks first, then acts. (do-while is the opposite: acts first, then checks.)

// ---- CODE ----
let executionCount = 0;

for (let index = 10; index < 5; index++) {
  executionCount++;
  console.log("this will never print");
}

console.log("times body ran:", executionCount);

// ---- OUTPUT ----
// times body ran: 0

// ---- ANSWER ----
// It never runs — a for loop checks the condition before doing anything.
