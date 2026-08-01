/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q06
   ============================================================= */

// ---- QUESTION ----
// What is a "guard clause", and why is throwing at the very top of a function
// better than nesting the real work inside a big if?

// ---- EXPLANATION ----
// A guard clause is a short check at the top of a function that throws (or
// returns) immediately when a precondition is not met, so the rest of the
// function can assume the precondition already holds.
// Without it, the real logic ends up nested inside "if (input is fine) { ... }",
// which grows deeper with every extra check you add.
// The trap: putting the guard clause AFTER some work has already run means that
// work happened for nothing once the throw cancels the call.

// ---- CODE ----
function withdrawFunds(accountBalance, amountRequested) {
  if (amountRequested <= 0) {
    throw new Error("withdrawFunds: amountRequested must be a positive number");
  }
  if (amountRequested > accountBalance) {
    throw new Error("withdrawFunds: amountRequested exceeds accountBalance");
  }

  // From here on the function can trust its inputs, no nested ifs needed.
  return accountBalance - amountRequested;
}

console.log("balance after valid withdrawal:", withdrawFunds(100, 40));

try {
  withdrawFunds(100, -5);
} catch (error) {
  console.log("caught:", error.message);
}

try {
  withdrawFunds(100, 500);
} catch (error) {
  console.log("caught:", error.message);
}

// ---- OUTPUT ----
// balance after valid withdrawal: 60
// caught: withdrawFunds: amountRequested must be a positive number
// caught: withdrawFunds: amountRequested exceeds accountBalance

// ---- ANSWER ----
// A guard clause throws immediately when a precondition fails, keeping the main
// logic flat and guaranteeing no partial work happens on bad input.
