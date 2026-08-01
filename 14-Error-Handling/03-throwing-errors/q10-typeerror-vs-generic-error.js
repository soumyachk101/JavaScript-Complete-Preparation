/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q10
   ============================================================= */

// ---- QUESTION ----
// When should you throw `new TypeError(...)` instead of a plain
// `new Error(...)`?

// ---- EXPLANATION ----
// Both are real Error objects with a message and a stack, so a naive catch
// block cannot tell them apart just by checking `instanceof Error`.
// The difference is `.name` and intent: TypeError signals "the value you gave
// me is the wrong kind of thing" (wrong typeof, wrong shape), while a plain
// Error signals a business-rule failure that has nothing to do with the type
// (insufficient funds, duplicate email, and so on).
// The trap: using generic Error for everything throws away information a
// caller could use to decide "should I retry with different input, or is this
// a business rule I need to satisfy differently".

// ---- CODE ----
function chargeCard(amountInCents) {
  if (typeof amountInCents !== "number") {
    throw new TypeError("chargeCard: amountInCents must be a number");
  }
  if (amountInCents > 100000) {
    throw new Error("chargeCard: amount exceeds the per-transaction limit");
  }
  return `charged ${amountInCents} cents`;
}

function describeFailure(action) {
  try {
    return action();
  } catch (error) {
    if (error instanceof TypeError) {
      return `bad input type: ${error.message}`;
    }
    return `business rule violation: ${error.message}`;
  }
}

console.log(describeFailure(() => chargeCard("500")));
console.log(describeFailure(() => chargeCard(999999)));
console.log(chargeCard(500));

// ---- OUTPUT ----
// bad input type: chargeCard: amountInCents must be a number
// business rule violation: chargeCard: amount exceeds the per-transaction limit
// charged 500 cents

// ---- ANSWER ----
// Throw TypeError for a wrong-kind-of-value problem and a plain Error for a
// business-rule failure, so callers can branch on error.name meaningfully.
