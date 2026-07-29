/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you log an error at a low level and still let the caller handle it?

// ---- EXPLANATION ----
// Rethrowing means catching an error, doing something local such as logging,
// and then throwing again so an outer catch still gets its turn.
// throw error rethrows the same object. throw new Error(message, { cause })
// wraps it in a friendlier message while keeping the original in .cause.
// The trap: catching, logging and then NOT rethrowing, which turns a real
// failure into a silent one that the caller mistakes for success.

// ---- CODE ----
const userRecords = { "u-1": { displayName: "Ada" } };

function loadUserRecord(userId) {
  try {
    if (!userRecords[userId]) {
      throw new Error("no record for " + userId);
    }
    return userRecords[userId];
  } catch (error) {
    console.log("  low level log:", error.message);
    throw new Error("loadUserRecord failed", { cause: error });
  }
}

console.log("looking up u-1");
console.log("  found:", loadUserRecord("u-1").displayName);

console.log("looking up u-9");
try {
  loadUserRecord("u-9");
} catch (error) {
  console.log("  caller sees:", error.message);
  console.log("  original cause:", error.cause.message);
}

// ---- OUTPUT ----
// looking up u-1
//   found: Ada
// looking up u-9
//   low level log: no record for u-9
//   caller sees: loadUserRecord failed
//   original cause: no record for u-9

// ---- ANSWER ----
// Rethrowing lets a low level function log the detail while the caller keeps
// control; the cause option preserves the original error inside the new one.
