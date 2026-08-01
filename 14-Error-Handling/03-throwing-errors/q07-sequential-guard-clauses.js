/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q07
   ============================================================= */

// ---- QUESTION ----
// When a function has several independent preconditions, how do you check
// them all without one giant condition, and which one wins if more than one
// is broken?

// ---- EXPLANATION ----
// Stack the guard clauses one after another, each with its own throw and its
// own message. JavaScript runs them top to bottom, so the FIRST failing guard
// is the one that throws - later guards never even run.
// This keeps every rule readable on its own line instead of buried inside
// `if (a && b && c)`, and each error message can be specific about which rule
// broke.
// The trap: ordering matters for which message the caller sees, so put the
// cheapest / most fundamental checks first (e.g. "is it a number" before
// "is it in range").

// ---- CODE ----
function scheduleMeeting(startHour) {
  if (typeof startHour !== "number") {
    throw new Error("scheduleMeeting: startHour must be a number");
  }
  if (startHour < 9 || startHour > 17) {
    throw new Error("scheduleMeeting: startHour must be between 9 and 17");
  }
  if (startHour % 1 !== 0) {
    throw new Error("scheduleMeeting: startHour must be a whole hour");
  }
  return `meeting scheduled at ${startHour}:00`;
}

console.log(scheduleMeeting(10));

try {
  scheduleMeeting("10");
} catch (error) {
  console.log("caught (wrong type):", error.message);
}

try {
  scheduleMeeting(20.5);
} catch (error) {
  // both the range guard and the whole-hour guard would fail here,
  // but the range guard runs first, so that is the message we get.
  console.log("caught (first broken guard wins):", error.message);
}

// ---- OUTPUT ----
// meeting scheduled at 10:00
// caught (wrong type): scheduleMeeting: startHour must be a number
// caught (first broken guard wins): scheduleMeeting: startHour must be between 9 and 17

// ---- ANSWER ----
// Stacked guard clauses run top to bottom and the first one that fails is the
// only one that throws, so order them from most fundamental to most specific.
