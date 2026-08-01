/* =============================================================
   14-Error-Handling / 05-custom-errors / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you create your own error type instead of throwing a plain Error?

// ---- EXPLANATION ----
// A custom error is just a class that extends Error. Even with an empty body
// it inherits message, name and stack from Error, and it can be thrown and
// caught like any other error.
// The win is that the class itself becomes a label: catch blocks can ask
// "is this a NotFoundError?" instead of matching on message text.
// The trap: an empty subclass still reports name "Error", because name is
// inherited from Error.prototype and nobody changed it.

// ---- CODE ----
class NotFoundError extends Error {}

function findUserById(userId) {
  const knownUsers = { 1: "ada", 2: "linus" };
  if (!(userId in knownUsers)) {
    throw new NotFoundError("no user with id " + userId);
  }
  return knownUsers[userId];
}

console.log("found user:", findUserById(1));

try {
  findUserById(99);
} catch (error) {
  console.log("caught message      :", error.message);
  console.log("constructor name    :", error.constructor.name);
  console.log("error.name          :", error.name);
  console.log("is a NotFoundError? ", error instanceof NotFoundError);
  console.log("is also an Error?   ", error instanceof Error);
}

// ---- OUTPUT ----
// found user: ada
// caught message      : no user with id 99
// constructor name    : NotFoundError
// error.name          : Error
// is a NotFoundError?  true
// is also an Error?    true

// ---- ANSWER ----
// `class NotFoundError extends Error {}` is a complete custom error type; the
// class gives you a name to catch on, but error.name still says "Error".
