/* =============================================================
   06-Functions / 07-recursion / Q04
   ============================================================= */

// ---- QUESTION ----
// Write a recursive function that counts down from a given number and then prints a final message.

// ---- EXPLANATION ----
// Countdown is the simplest recursion example: print, then call with n-1.
// Base case: when currentNumber is 0, print "Blast off" and return.
// Printing before the recursive case means numbers go from big to small.
// WHY: this clearly shows each call handling one step.
// Common bug: passing `currentNumber` instead of `currentNumber - 1` -> infinite recursion.

// ---- CODE ----
function countdownFrom(currentNumber) {
  if (currentNumber === 0) {
    console.log("Blast off!");
    return;
  }
  console.log("Counting down: " + currentNumber);
  countdownFrom(currentNumber - 1);
}

countdownFrom(5);

// ---- OUTPUT ----
// Counting down: 5
// Counting down: 4
// Counting down: 3
// Counting down: 2
// Counting down: 1
// Blast off!

// ---- ANSWER ----
// Printing then calling with n-1 gives a countdown.
// The base case at 0 prints "Blast off" and stops the recursion.
