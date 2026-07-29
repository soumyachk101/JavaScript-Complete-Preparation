/* =============================================================
   05-Loops / 02-while-loop / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you rewrite a for loop as a while loop, and a while loop back as a for loop?

// ---- EXPLANATION ----
// A for loop packs three parts into one line: init, condition, update.
// A while loop uses exactly the same three parts, only spread out — the init
// goes above the loop, the condition stays in the parentheses, and the update
// goes at the bottom of the body.
// Because the parts are identical, any for loop can become a while loop and
// any while loop can become a for loop. Pick for when the count is known ahead
// of time, and while when the stopping point is discovered as you go.

// ---- CODE ----
console.log("for loop version:");
for (let currentIndex = 1; currentIndex <= 3; currentIndex++) {
  console.log("  currentIndex =", currentIndex);
}

console.log("same thing as a while loop:");
let currentIndex = 1;
while (currentIndex <= 3) {
  console.log("  currentIndex =", currentIndex);
  currentIndex++;
}

console.log("a while loop turned back into a for loop:");
for (let remainingFuel = 3; remainingFuel > 0; remainingFuel--) {
  console.log("  remainingFuel =", remainingFuel);
}

// ---- OUTPUT ----
// for loop version:
//   currentIndex = 1
//   currentIndex = 2
//   currentIndex = 3
// same thing as a while loop:
//   currentIndex = 1
//   currentIndex = 2
//   currentIndex = 3
// a while loop turned back into a for loop:
//   remainingFuel = 3
//   remainingFuel = 2
//   remainingFuel = 1

// ---- ANSWER ----
// Move the init above the loop and the update to the end of the body to get a
// while loop; pull those two parts back into the parentheses to get a for loop.
