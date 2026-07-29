/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you signal a failure from your own function, and what does the caller
// actually receive in the catch block?

// ---- EXPLANATION ----
// throw new Error(message) is the standard way to report a failure.
// The Error object carries a name, a message and a stack, and it passes
// instanceof Error, so every catch block and logging tool understands it.
// Control jumps straight to the nearest catch, so the function returns nothing
// once it throws - the caller never sees a half computed value.
// The trap is throwing something that is not an Error; the next files show why.

// ---- CODE ----
function withdrawFromAccount(currentBalance, requestedAmount) {
  if (requestedAmount > currentBalance) {
    throw new Error("insufficient funds for withdrawal");
  }
  return currentBalance - requestedAmount;
}

console.log("balance after a small withdrawal:", withdrawFromAccount(100, 30));

try {
  withdrawFromAccount(100, 250);
} catch (error) {
  console.log("caught name     :", error.name);
  console.log("caught message  :", error.message);
  console.log("instanceof Error?", error instanceof Error);
  console.log("has a stack?", error.stack !== undefined);
}

// ---- OUTPUT ----
// FILL

// ---- ANSWER ----
// throw new Error(message) reports a failure with a name, a message and a
// stack, and jumps straight to the nearest catch instead of returning.
