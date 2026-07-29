/* =============================================================
   04-Conditionals / 07-practice-problems / Q02
   ============================================================= */

// ---- QUESTION ----
// Write a function that classifies a number as positive, negative or zero, and
// test it with several values.

// ---- EXPLANATION ----
// There are three possibilities, so an if / else if / else chain is needed.
// First check > 0, then < 0, and everything else is zero.
// Trap: writing only `if (n > 0)` and `if (n < 0)` prints nothing for zero.
// The final else acts as the default, so no case is missed.

// ---- CODE ----
function classifyNumber(inputNumber) {
  if (inputNumber > 0) {
    return "positive";
  } else if (inputNumber < 0) {
    return "negative";
  } else {
    return "zero";
  }
}

const numbersToTest = [25, -13, 0, 0.5, -0.5];
for (const inputNumber of numbersToTest) {
  console.log("number =", inputNumber, "->", classifyNumber(inputNumber));
}

// ---- OUTPUT ----
// number = 25 -> positive
// number = -13 -> negative
// number = 0 -> zero
// number = 0.5 -> positive
// number = -0.5 -> negative

// ---- ANSWER ----
// if (n > 0) is positive, else if (n < 0) is negative, else zero.
// Without the final else, the zero case would be missed.
