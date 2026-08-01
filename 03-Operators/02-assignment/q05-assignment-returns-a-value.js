/* =============================================================
   03-Operators / 02-assignment / Q05
   ============================================================= */

// ---- QUESTION ----
// Assignment is an expression - what value does it return?

// ---- EXPLANATION ----
// An assignment evaluates to the value that was assigned, which is why chaining
// works and why "if (value = 5)" is always truthy.
// This is what makes the classic "while ((match = regex.exec(text)) !== null)"
// loop possible: assign and test in one step.
// Compound assignments return the new value too, and ++ / -- return the old or
// new value depending on position.
// Use it deliberately and wrap it in extra parentheses so readers see it is
// intentional, not a typo for ==.

// ---- CODE ----
let selectedPlan;
console.log("value of an assignment:", (selectedPlan = "pro"));

let totalScore = 10;
console.log("value of totalScore += 5:", (totalScore += 5));

let attemptCount = 0;
console.log("value of attemptCount++ :", attemptCount++, "| now:", attemptCount);
console.log("value of ++attemptCount :", ++attemptCount);

// Deliberate assign-and-test: pull every word out of a string.
const logLine = "user=42 action=login status=ok";
const pairPattern = /(\w+)=(\w+)/g;
let currentMatch;
while ((currentMatch = pairPattern.exec(logLine)) !== null) {
  console.log("parsed pair:", currentMatch[1], "->", currentMatch[2]);
}

// Accidental version: assignment inside a condition is always truthy here.
let retryLimit = 0;
if ((retryLimit = 3)) {
  console.log("condition passed because the assignment returned:", retryLimit);
}

// ---- OUTPUT ----
// value of an assignment: pro
// value of totalScore += 5: 15
// value of attemptCount++ : 0 | now: 1
// value of ++attemptCount : 2
// parsed pair: user -> 42
// parsed pair: action -> login
// parsed pair: status -> ok
// condition passed because the assignment returned: 3

// ---- ANSWER ----
// An assignment expression returns the assigned value, which enables chaining
// and assign-and-test loops.
