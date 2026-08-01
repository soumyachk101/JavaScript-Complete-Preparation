/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q23
   ============================================================= */

// ---- QUESTION ----
// How do you build a division helper for a specific domain (say, splitting a
// bill) that reports a meaningful domain error instead of quietly returning
// Infinity or NaN?

// ---- EXPLANATION ----
// A generic `safeDivide` (see 07-defensive-code) is reusable but speaks in
// generic terms ("cannot divide by zero"). A domain-specific wrapper around
// it can give a message that actually matches the situation it is used in -
// "cannot split a bill among 0 people" reads far better in a receipts app
// than a bare arithmetic complaint.
// It also gets to add domain-specific rules a generic divider should not
// know about, like rejecting a negative number of people.
// The trap: catching the generic error and rethrowing a nicer one is only
// worth it if the nicer message is genuinely clearer - do not wrap an error
// just to rename it to something equally vague.

// ---- CODE ----
class SplitBillError extends Error {
  constructor(message) {
    super(message);
    this.name = "SplitBillError";
  }
}

function splitBillEqually(totalAmount, peopleCount) {
  if (!Number.isInteger(peopleCount) || peopleCount < 0) {
    throw new SplitBillError(`peopleCount must be a non-negative whole number, got ${peopleCount}`);
  }
  if (peopleCount === 0) {
    throw new SplitBillError("cannot split a bill among 0 people");
  }
  return totalAmount / peopleCount;
}

console.log("share per person:", splitBillEqually(90, 3));

for (const peopleCount of [0, -2, 2.5]) {
  try {
    splitBillEqually(90, peopleCount);
  } catch (error) {
    console.log(`rejected (${error.name}):`, error.message);
  }
}

// ---- OUTPUT ----
// share per person: 30
// rejected (SplitBillError): cannot split a bill among 0 people
// rejected (SplitBillError): peopleCount must be a non-negative whole number, got -2
// rejected (SplitBillError): peopleCount must be a non-negative whole number, got 2.5

// ---- ANSWER ----
// Wrap the zero-division guard in a domain-specific error with a message that
// matches the actual use case, plus any extra domain rules a generic divider should not know about.
