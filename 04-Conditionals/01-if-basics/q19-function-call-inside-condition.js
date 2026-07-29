/* =============================================================
   04-Conditionals / 01-if-basics / Q19
   ============================================================= */

// ---- QUESTION ----
// What happens when you call a function inside an `if` condition, and why
// can that be dangerous if the function has side effects?

// ---- EXPLANATION ----
// Writing a function call inside a condition RUNS the function, and its
// return value acts as the condition.
// Problem: if the function changes something (increments a counter, logs,
// makes an API call), then every time the condition is checked, that action
// happens again.
// Combining with && or || means the function could even be called twice in
// one line.
// Good practice: call it once, store the result in a variable, then check that.

// ---- CODE ----
let checkCount = 0;

function isEligible(userAge) {
  checkCount = checkCount + 1;
  console.log("isEligible() was called, checkCount =", checkCount);
  return userAge >= 18;
}

if (isEligible(20)) {
  console.log("Age 20 -> eligible");
}

if (isEligible(15)) {
  console.log("This line won't print");
}

if (isEligible(20) && isEligible(30)) {
  console.log("Both eligible, but the function ran twice");
}

console.log("Total calls so far:", checkCount);

const eligibleResult = isEligible(40);
if (eligibleResult) {
  console.log("Calling once and storing the result in a variable is good practice");
}
console.log("Final checkCount =", checkCount);

// ---- OUTPUT ----
// isEligible() was called, checkCount = 1
// Age 20 -> eligible
// isEligible() was called, checkCount = 2
// isEligible() was called, checkCount = 3
// isEligible() was called, checkCount = 4
// Both eligible, but the function ran twice
// Total calls so far: 4
// isEligible() was called, checkCount = 5
// Calling once and storing the result in a variable is good practice
// Final checkCount = 5

// ---- ANSWER ----
// Writing a function in a condition runs it, and its return value becomes the condition.
// If it has side effects, store the result in a variable once, then use that in the if.
