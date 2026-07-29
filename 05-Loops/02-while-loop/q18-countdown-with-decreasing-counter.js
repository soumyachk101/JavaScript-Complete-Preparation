/* =============================================================
   05-Loops / 02-while-loop / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you write a countdown with a while loop that decreases its counter?

// ---- EXPLANATION ----
// A counter does not have to grow. Start it high, compare it against a lower
// bound, and shrink it in the body — the loop still ends because each pass
// moves the counter closer to the bound.
// The direction of the update must match the comparison: counting down needs
// a "greater than" style test, otherwise the condition is false immediately or
// never becomes false at all.
// Real-world use: launch timers, retry budgets, remaining lives in a game.

// ---- CODE ----
let secondsRemaining = 5;

while (secondsRemaining > 0) {
  console.log("T minus", secondsRemaining);
  secondsRemaining--;
}
console.log("liftoff, secondsRemaining is", secondsRemaining);

// Counting down in steps of two, ending at an inclusive lower bound.
let currentFloor = 10;
while (currentFloor >= 4) {
  console.log("stopping at floor", currentFloor);
  currentFloor = currentFloor - 2;
}

// ---- OUTPUT ----
// T minus 5
// T minus 4
// T minus 3
// T minus 2
// T minus 1
// liftoff, secondsRemaining is 0
// stopping at floor 10
// stopping at floor 8
// stopping at floor 6
// stopping at floor 4

// ---- ANSWER ----
// Start the counter high, test it with > or >= against the lower bound, and
// decrease it inside the body so the condition eventually turns false.
