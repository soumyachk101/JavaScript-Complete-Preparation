/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q14
   ============================================================= */

// ---- QUESTION ----
// A lookup function cannot find what it was asked for - should it throw, or
// quietly return null?

// ---- EXPLANATION ----
// Both are legitimate, but they answer different questions. Returning null (or
// undefined) fits a case the caller is expected to HANDLE as a normal outcome,
// like "search found nothing".
// Throwing fits a case that should never happen if the rest of the program is
// correct, or one the caller cannot safely ignore - silently returning null
// there just moves the crash further down the code where it is much harder to
// trace back to the real cause.
// The trap: silently returning null for "user not found" INSIDE a function
// that then keeps going and calls `.email` on that null - that is a crash
// with a useless stack trace, far from the real problem.

// ---- CODE ----
const userDirectory = { 101: { name: "Amy" }, 102: { name: "Ben" } };

function findUserOrNull(userId) {
  // a "not found" is an expected, normal outcome for a search - null is fine.
  return userDirectory[userId] ?? null;
}

function getUserOrThrow(userId) {
  const user = userDirectory[userId];
  if (!user) {
    // this function's contract promises a real user - failing loudly is correct.
    throw new Error(`getUserOrThrow: no user with id ${userId}`);
  }
  return user;
}

console.log("search result for missing id:", findUserOrNull(999));

try {
  getUserOrThrow(999);
} catch (error) {
  console.log("caught loudly instead of crashing later:", error.message);
}

console.log("found user:", getUserOrThrow(101).name);

// ---- OUTPUT ----
// search result for missing id: null
// caught loudly instead of crashing later: getUserOrThrow: no user with id 999
// found user: Amy

// ---- ANSWER ----
// Return null for an expected "nothing found" case the caller will check;
// throw when the caller relies on always getting a real value back.
