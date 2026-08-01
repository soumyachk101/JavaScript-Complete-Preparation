/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you make sure a required argument was actually passed, given that a
// missing argument is just `undefined` in JavaScript rather than an error?

// ---- EXPLANATION ----
// JavaScript never complains when a caller forgets an argument - the parameter
// simply becomes `undefined` inside the function, and the bug only shows up
// later as a confusing crash somewhere else.
// The fix is a guard that checks for `undefined` (or `null`) right away and
// throws a clear error naming the missing argument.
// The trap: checking `if (!value)` also rejects `0`, `""` and `false`, which
// may be perfectly valid required values - check for undefined/null instead.

// ---- CODE ----
function createUser(username, email) {
  if (username === undefined || username === null) {
    throw new Error("createUser: 'username' is required");
  }
  if (email === undefined || email === null) {
    throw new Error("createUser: 'email' is required");
  }
  return { username, email };
}

console.log("created:", createUser("lisa", "lisa@example.com"));

try {
  createUser(undefined, "lisa@example.com");
} catch (error) {
  console.log("caught:", error.message);
}

try {
  createUser("", "lisa@example.com"); // empty string is a valid falsy value here
} catch (error) {
  console.log("this should not run:", error.message);
}
console.log("empty string username was accepted, not rejected");

// ---- OUTPUT ----
// created: { username: 'lisa', email: 'lisa@example.com' }
// caught: createUser: 'username' is required
// empty string username was accepted, not rejected

// ---- ANSWER ----
// Check explicitly for undefined/null to catch a missing argument, rather than
// a generic falsy check that would also reject valid values like 0 or "".
