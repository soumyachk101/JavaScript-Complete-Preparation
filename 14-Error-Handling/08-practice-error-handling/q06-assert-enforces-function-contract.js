/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you use assert to enforce a full function contract: preconditions on
// the inputs and a postcondition on the result?

// ---- EXPLANATION ----
// A contract states what a function demands and what it promises. Assertions
// at the top guard the inputs; an assertion before the return guards the
// promise, so a bug inside the body is caught here rather than three layers up.
// Precondition failures blame the caller, postcondition failures blame the
// function itself, so give the two kinds of message different wording.

// ---- CODE ----
function assert(condition, message) {
  if (!condition) {
    const contractError = new Error(message);
    contractError.name = "ContractError";
    throw contractError;
  }
}

function withdraw(accountBalance, requestedAmount) {
  assert(Number.isFinite(accountBalance), "precondition: balance must be finite");
  assert(Number.isFinite(requestedAmount), "precondition: amount must be finite");
  assert(requestedAmount > 0, "precondition: amount must be positive");
  assert(requestedAmount <= accountBalance, "precondition: amount exceeds balance");

  const remainingBalance = accountBalance - requestedAmount;
  assert(remainingBalance >= 0, "postcondition: balance went negative");
  return remainingBalance;
}

console.log("withdraw 30 from 100 leaves:", withdraw(100, 30));

const badCalls = [
  { balance: 100, amount: -5 },
  { balance: 100, amount: 250 },
  { balance: "100", amount: 10 },
];

for (const call of badCalls) {
  try {
    withdraw(call.balance, call.amount);
    console.log("unexpectedly allowed:", call.amount);
  } catch (contractError) {
    console.log(`${contractError.name} ->`, contractError.message);
  }
}

// ---- OUTPUT ----
// withdraw 30 from 100 leaves: 70
// ContractError -> precondition: amount must be positive
// ContractError -> precondition: amount exceeds balance
// ContractError -> precondition: balance must be finite

// ---- ANSWER ----
// Preconditions guard what the caller supplies and a postcondition guards what
// the function returns, so contract breaks surface exactly where they happen.
