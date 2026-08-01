/* =============================================================
   14-Error-Handling / 05-custom-errors / Q07
   ============================================================= */

// ---- QUESTION ----
// When you check a custom error with instanceof, which classes report true?

// ---- EXPLANATION ----
// instanceof walks the prototype chain, so an error made from a subclass is an
// instance of its own class, of every class above it, and of Error itself.
// That is what makes a hierarchy useful: catch narrowly with the leaf class or
// broadly with a parent, using the same objects.
// The trap: instanceof is false for a sibling class, and it says nothing about
// which class actually built the object - use error.constructor.name for that.

// ---- CODE ----
class AppError extends Error {
  constructor(message) {
    super(message);
    this.name = "AppError";
  }
}

class DatabaseError extends AppError {
  constructor(message) {
    super(message);
    this.name = "DatabaseError";
  }
}

class NetworkError extends AppError {
  constructor(message) {
    super(message);
    this.name = "NetworkError";
  }
}

const databaseError = new DatabaseError("connection pool exhausted");

console.log("instanceof DatabaseError:", databaseError instanceof DatabaseError);
console.log("instanceof AppError     :", databaseError instanceof AppError);
console.log("instanceof Error        :", databaseError instanceof Error);
console.log("instanceof NetworkError :", databaseError instanceof NetworkError);
console.log("instanceof Object       :", databaseError instanceof Object);
console.log("built by                :", databaseError.constructor.name);

const plainError = new Error("just an error");
console.log("plain error is an AppError?", plainError instanceof AppError);

// ---- OUTPUT ----
// instanceof DatabaseError: true
// instanceof AppError     : true
// instanceof Error        : true
// instanceof NetworkError : false
// instanceof Object       : true
// built by                : DatabaseError
// plain error is an AppError? false

// ---- ANSWER ----
// A custom error is an instance of its own class, of every parent class and of
// Error - but never of a sibling class.
