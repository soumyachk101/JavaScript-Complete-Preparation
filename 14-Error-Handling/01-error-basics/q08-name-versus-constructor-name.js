/* =============================================================
   14-Error-Handling / 01-error-basics / Q08
   ============================================================= */

// ---- QUESTION ----
// How does error.name differ from error.constructor.name?

// ---- EXPLANATION ----
// error.name is a writable string property, while error.constructor.name comes
// from the class that actually built the object. Normally they agree, so people
// treat them as interchangeable. They stop agreeing the moment someone assigns
// a custom name, or defines a subclass without setting name in the constructor.
// The trap: matching on name is easy to fake, so it is the weaker check.

// ---- CODE ----
const rangeMistake = new RangeError("index out of range");
console.log("agree normally  :", rangeMistake.name, "|", rangeMistake.constructor.name);

const disguisedError = new TypeError("looks like something else");
disguisedError.name = "NotFoundError";
console.log("after renaming  :", disguisedError.name, "|", disguisedError.constructor.name);

class DatabaseError extends Error {}
const databaseFailure = new DatabaseError("connection refused");
console.log("subclass no name:", databaseFailure.name, "|", databaseFailure.constructor.name);

class TimeoutError extends Error {
  constructor(message) {
    super(message);
    this.name = "TimeoutError";
  }
}
const timeoutFailure = new TimeoutError("took too long");
console.log("subclass w/ name:", timeoutFailure.name, "|", timeoutFailure.constructor.name);

// ---- OUTPUT ----
// agree normally  : RangeError | RangeError
// after renaming  : NotFoundError | TypeError
// subclass no name: Error | DatabaseError
// subclass w/ name: TimeoutError | TimeoutError

// ---- ANSWER ----
// name is a writable label that can be overwritten or left inherited, while
// constructor.name always reflects the class that really created the object.
