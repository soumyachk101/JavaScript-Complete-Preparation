/* =============================================================
   14-Error-Handling / 05-custom-errors / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you build a two-level error hierarchy where AppError is the shared
// base and ValidationError is one specific kind of it?

// ---- EXPLANATION ----
// The base class holds what every application error shares - here a code and an
// isOperational flag - and each child adds its own detail on top.
// A child constructor calls super(message, code) so the base still does the
// common work, then sets its own name and extra fields.
// The trap: set this.name in the child AFTER super(), otherwise the base
// constructor's assignment overwrites it and every error reports "AppError".

// ---- CODE ----
class AppError extends Error {
  constructor(message, code) {
    super(message);
    this.name = "AppError";
    this.code = code;
    this.isOperational = true;
  }
}

class ValidationError extends AppError {
  constructor(message, fieldName) {
    super(message, "VALIDATION_FAILED");
    this.name = "ValidationError";
    this.fieldName = fieldName;
  }
}

const baseError = new AppError("config file could not be loaded", "CONFIG_UNREADABLE");
const childError = new ValidationError("price must be positive", "price");

console.log("base name           :", baseError.name);
console.log("base code           :", baseError.code);
console.log("child name          :", childError.name);
console.log("child code          :", childError.code);
console.log("child fieldName     :", childError.fieldName);
console.log("child inherited flag:", childError.isOperational);
console.log("child is AppError?  :", childError instanceof AppError);
console.log("base is Validation? :", baseError instanceof ValidationError);

// ---- OUTPUT ----
// base name           : AppError
// base code           : CONFIG_UNREADABLE
// child name          : ValidationError
// child code          : VALIDATION_FAILED
// child fieldName     : price
// child inherited flag: true
// child is AppError?  : true
// base is Validation? : false

// ---- ANSWER ----
// The base class carries the shared fields, the child calls super(...) and then
// sets its own name and extras - order matters, name last.
