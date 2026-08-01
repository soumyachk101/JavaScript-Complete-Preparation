/* =============================================================
   14-Error-Handling / 07-defensive-code / Q02
   ============================================================= */

// ---- QUESTION ----
// Why should a function check its arguments on the very first lines instead of
// discovering the problem halfway through the work?

// ---- EXPLANATION ----
// A guard at the top runs before any side effect happens, so a rejected call
// leaves the system exactly as it was.
// A guard in the middle throws after some work is already committed, which
// leaves half-finished state behind: reserved stock, a written row, a sent
// email.
// The trap is that both versions "throw correctly" - only the early one is
// safe to retry.

// ---- CODE ----
const auditTrail = [];

function chargeCardLateCheck(customerId, amountInCents) {
  auditTrail.push("reserved stock for " + customerId);
  if (!Number.isInteger(amountInCents) || amountInCents <= 0) {
    throw new RangeError("amount must be a positive whole number of cents");
  }
  return "charged " + amountInCents;
}

function chargeCardEarlyCheck(customerId, amountInCents) {
  if (!Number.isInteger(amountInCents) || amountInCents <= 0) {
    throw new RangeError("amount must be a positive whole number of cents");
  }
  auditTrail.push("reserved stock for " + customerId);
  return "charged " + amountInCents;
}

try {
  chargeCardLateCheck("cust-1", -50);
} catch (error) {
  console.log("late check threw:", error.name);
}
console.log("audit trail after late check :", auditTrail.length, auditTrail);

try {
  chargeCardEarlyCheck("cust-2", -50);
} catch (error) {
  console.log("early check threw:", error.name);
}
console.log("audit trail after early check:", auditTrail.length, auditTrail);

console.log("valid call:", chargeCardEarlyCheck("cust-3", 1999));
console.log("audit trail at the end       :", auditTrail.length, auditTrail);

// ---- OUTPUT ----
// late check threw: RangeError
// audit trail after late check : 1 [ 'reserved stock for cust-1' ]
// early check threw: RangeError
// audit trail after early check: 1 [ 'reserved stock for cust-1' ]
// valid call: charged 1999
// audit trail at the end       : 2 [ 'reserved stock for cust-1', 'reserved stock for cust-3' ]

// ---- ANSWER ----
// Guard first, work second: failing fast at the top of a function means a bad
// call changes nothing, so there is no half-finished state to clean up.
