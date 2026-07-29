/* =============================================================
   06-Functions / 07-recursion / Q01
   ============================================================= */

// ---- QUESTION ----
// What is recursion, and how does a function that calls itself finally stop?

// ---- EXPLANATION ----
// Recursion means a function calls itself again, breaking the problem into a smaller one.
// With each call, the input gets a bit smaller, so eventually it reaches the base case and stops.
// The base case is the condition where recursion returns without calling again.
// WHY: many problems (trees, nested data) are hard to write with loops, but easy with recursion.
// Common bug: calling with the same value instead of shrinking the input -> the function never stops.

// ---- CODE ----
function sayHello(remainingTimes) {
  if (remainingTimes === 0) {
    return; // base case: recursion stops here
  }
  console.log("Hello! remainingTimes = " + remainingTimes);
  sayHello(remainingTimes - 1); // recursive case: input is shrinking
}

sayHello(3);
console.log("Function finished without any loop keyword");

// ---- OUTPUT ----
// Hello! remainingTimes = 3
// Hello! remainingTimes = 2
// Hello! remainingTimes = 1
// Function finished without any loop keyword

// ---- ANSWER ----
// Recursion = a function calls itself, shrinking the input each time.
// Without a base case, it never stops.
