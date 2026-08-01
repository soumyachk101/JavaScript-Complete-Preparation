/* =============================================================
   03-Operators / 04-logical-and-others / Q02
   ============================================================= */

// ---- QUESTION ----
// What is short-circuit evaluation and why does it matter?

// ---- EXPLANATION ----
// && stops as soon as it finds a falsy operand and || stops as soon as it finds
// a truthy one - the remaining operands are never evaluated at all.
// This is not just an optimisation: it changes behaviour, because side effects on
// the skipped side never happen.
// It lets you order a condition so the cheap or safe check comes first, for
// example "list && list.length > 0" avoiding a crash on undefined.
// The trap is hiding a needed side effect on the right side, where it silently
// stops running.

// ---- CODE ----
function checkPermission(label) {
  console.log("  -> checkPermission ran for", label);
  return true;
}

console.log("false && checkPermission:", false && checkPermission("A"));
console.log("true  && checkPermission:", true && checkPermission("B"));
console.log("true  || checkPermission:", true || checkPermission("C"));
console.log("false || checkPermission:", false || checkPermission("D"));

// Ordering protects the expensive or unsafe check.
const missingList = undefined;
console.log("safe length check:", Boolean(missingList && missingList.length > 0));

// The trap: a side effect that quietly stops happening.
let auditCounter = 0;
function recordAudit() {
  auditCounter += 1;
  return true;
}
const isFeatureEnabled = false;
if (isFeatureEnabled && recordAudit()) {
  console.log("feature branch");
}
console.log("auditCounter after skipped side effect:", auditCounter);

recordAudit();
console.log("auditCounter after explicit call      :", auditCounter);

// ---- OUTPUT ----
// false && checkPermission: false
//   -> checkPermission ran for B
// true  && checkPermission: true
// true  || checkPermission: true
//   -> checkPermission ran for D
// false || checkPermission: true
// safe length check: false
// auditCounter after skipped side effect: 0
// auditCounter after explicit call      : 1

// ---- ANSWER ----
// && and || stop evaluating once the result is decided, so the skipped side
// never runs - use it for safety, never to hide a needed side effect.
