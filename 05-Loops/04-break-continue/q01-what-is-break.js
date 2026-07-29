/* =============================================================
   05-Loops / 04-break-continue / Q01
   ============================================================= */

// ---- QUESTION ----
// What does `break` do inside a loop?

// ---- EXPLANATION ----
// It stops the loop entirely, right away. Remaining iterations don't run,
// and lines after break in that iteration don't run either.
// Code AFTER the loop still runs.

// ---- CODE ----
const numberList = [4, 8, 15, 16, 23, 42];

for (let index = 0; index < numberList.length; index++) {
  const currentNumber = numberList[index];

  if (currentNumber > 10) {
    console.log("found a number bigger than 10:", currentNumber, "- stopping the loop");
    break;
  }

  console.log("checking:", currentNumber);
}

console.log("code after the loop runs");

// ---- OUTPUT ----
// checking: 4
// checking: 8
// found a number bigger than 10: 15 - stopping the loop
// code after the loop runs

// ---- ANSWER ----
// break stops the whole loop, and code continues from the line after the loop.
